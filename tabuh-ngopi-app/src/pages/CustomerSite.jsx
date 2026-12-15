
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ShoppingBasket,
  Leaf,
  Clock3,
  MapPin,
  Instagram,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import { menuItems, formatRupiah } from '../data/menu';
import ProductCard from '../components/ProductCard';
import CartDrawer from '../components/CartDrawer';
import ChatAssistant from '../components/ChatAssistant';
import { saveOrder } from '../services/orderService';

const WA_NUMBER = '6281234567890';

export default function CustomerSite({ onOwner }) {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [filter, setFilter] = useState('Semua');
  const [checkout, setCheckout] = useState(false);
  const [payment, setPayment] = useState(false);
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    note: '',
  });
  const [orderId, setOrderId] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const count = Object.values(cart).reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  const shown = useMemo(
    () =>
      filter === 'Semua'
        ? menuItems
        : menuItems.filter(item => item.category === filter),
    [filter]
  );

  function add(item) {
    setCart(prev => ({
      ...prev,
      [item.id]: {
        ...item,
        qty: (prev[item.id]?.qty || 0) + 1,
      },
    }));

    setCartOpen(true);
  }

  function qty(id, delta) {
    setCart(prev => {
      const next = { ...prev };

      if (!next[id]) return prev;

      next[id] = {
        ...next[id],
        qty: next[id].qty + delta,
      };

      if (next[id].qty <= 0) {
        delete next[id];
      }

      return next;
    });
  }

  function checkoutNow() {
    if (count === 0) return;

    if (count > 10) {
      const lines = Object.values(cart)
        .map(
          item =>
            `${item.name} x${item.qty} — ${formatRupiah(
              item.qty * item.price
            )}`
        )
        .join('\n');

      const msg = `Halo Tabuh Ngopi, saya ingin memesan dalam jumlah banyak:\n${lines}\nTotal: ${formatRupiah(total)}\nNama: ${customer.name || '-'}`;

      window.open(
        `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,
        '_blank'
      );

      return;
    }

    setCartOpen(false);
    setCheckout(true);
    setError('');
  }

  async function submitOrder(e) {
    e.preventDefault();

    if (saving || count === 0) return;

    setSaving(true);
    setError('');

    const order = {
      id: 'TN-' + Date.now().toString().slice(-6),
      customer: customer.name,
      phone: customer.phone,
      source: 'Website',
      items: Object.values(cart).map(item => ({
        name: item.name,
        qty: item.qty,
        price: item.price,
      })),
      total,
      status: 'Menunggu Pembayaran',
      paymentStatus: 'pending',
      paymentMethod: null,
      createdAt: new Date().toISOString(),
      note: customer.note,
    };

    try {
      await saveOrder(order);

      setOrderId(order.id);
      setCheckout(false);
      setPayment(true);
    } catch (err) {
      setError(err.message || 'Gagal membuat pesanan.');
    } finally {
      setSaving(false);
    }
  }

  function closePayment() {
    setPayment(false);
    setOrderId('');
    setCart({});
    setCustomer({
      name: '',
      phone: '',
      note: '',
    });
  }

  return (
    <div className="customer-site">
      <header className="site-nav">
        <a href="#home" className="wordmark">
          Tabuh ngopi
        </a>

        <nav>
          <a href="#home">BERANDA</a>
          <a href="#menu">MENU</a>
          <a href="#about">TENTANG KAMI</a>
          <a href="#contact">KONTAK</a>
        </nav>

        <div className="nav-actions">
          <span className="mini-logo">☕</span>

          <button
            className="nav-cart"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBasket size={17} />
            <em>{count}</em>
          </button>

          <button
            className="btn btn-small btn-brown"
            onClick={() => setCartOpen(true)}
          >
            Order now <ShoppingBasket size={13} />
          </button>
        </div>

        <button
          className="mobile-menu"
          onClick={() =>
            document
              .getElementById('menu')
              .scrollIntoView({ behavior: 'smooth' })
          }
        >
          Menu
        </button>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-left">
            <div className="hero-copy">
              <span className="eyebrow">THE SPECIALTY MENU</span>

              <h1>
                JEDA SEJENAK
                <br />
                <i>PULIHKAN SUASANA</i>
              </h1>

              <p>
                Lepaskan lelah dan penat dengan racikan kopi
                <br className="desktop-only" /> dan matcha terbaik kami.
              </p>

              <div className="hero-ctas">
                <a href="#menu" className="btn btn-cream">
                  Order now <ShoppingBasket size={14} />
                </a>

                <a href="#menu" className="btn btn-outline-cream">
                  Explore Menu <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <img
              className="hero-splash green-splash"
              src="/assets/7.png"
              alt=""
            />

            <img
              className="hero-drink coffee-drink"
              src="/assets/3 (1).png"
              alt="Coffee"
            />
          </div>

          <div className="hero-right">
            <div className="hero-right-glow" />

            <img
              className="hero-splash coffee-splash"
              src="/assets/6.png"
              alt=""
            />

            <img
              className="hero-drink matcha-drink"
              src="/assets/Brown_Sugar_Matcha_Latte.png"
              alt="Brown Sugar Matcha Latte"
            />

            <div className="hero-beans" />
          </div>

          <div className="hero-bottom-note">
            A LITTLE BREAK, A BETTER DAY <span>✳</span>
          </div>
        </section>

        <section className="intro-strip">
          <div>
            <Leaf />
            <b>Made with care</b>
            <span>Bahan pilihan, diracik sepenuh hati.</span>
          </div>

          <div>
            <Clock3 />
            <b>Your daily pause</b>
            <span>Teman terbaik untuk jeda sejenak.</span>
          </div>

          <div>
            <ShoppingBasket />
            <b>Easy ordering</b>
            <span>Pesan favoritmu dengan mudah.</span>
          </div>
        </section>

        <section id="menu" className="menu-section section-pad">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark-eyebrow">
                A LITTLE SOMETHING FOR YOU
              </span>

              <h2>
                Our <i>Menu</i>
              </h2>

              <p>Temukan racikan favorit untuk menemani harimu.</p>
            </div>

            <div className="filter-pills">
              {['Semua', 'Coffee', 'Matcha', 'Non Coffee'].map(
                category => (
                  <button
                    key={category}
                    className={filter === category ? 'active' : ''}
                    onClick={() => setFilter(category)}
                  >
                    {category}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="product-grid">
            {shown.map(item => (
              <ProductCard
                key={item.id}
                item={item}
                onAdd={add}
              />
            ))}
          </div>

          <div className="menu-footnote">
            * Harga dapat berubah sewaktu-waktu. Ketersediaan menu mengikuti stok harian.
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-image">
            <img
              src="/assets/349676e9467780ffe283a8fbeb64f30b.jpg"
              alt="Biji kopi pilihan"
            />

            <span>
              TAKE A BREAK
              <br />
              WITH US
            </span>
          </div>

          <div className="about-copy">
            <span className="eyebrow">OUR LITTLE STORY</span>

            <h2>
              Secangkir rasa,
              <br />
              <i>sejenak cerita.</i>
            </h2>

            <p>
              Tabuh Ngopi hadir untuk menemani jeda kecil di tengah
              kesibukanmu. Dari kopi yang hangat hingga matcha yang
              menenangkan, setiap gelas diracik untuk menghadirkan
              suasana yang lebih baik.
            </p>

            <a href="#contact" className="btn btn-dark">
              Kenali kami <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div>
            <span className="eyebrow">COME SAY HELLO</span>

            <h2>
              Temukan jedamu
              <br />
              <i>di Tabuh Ngopi.</i>
            </h2>

            <p>
              Punya pertanyaan atau ingin pesan untuk acara spesial?
              Kami siap menyambutmu.
            </p>

            <a
              className="btn btn-cream"
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={15} /> Hubungi kami
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <MapPin />
            </div>

            <h3>Visit our corner</h3>

            <p>
              Informasi alamat dan jam operasional dapat ditambahkan di sini.
            </p>

            <div className="contact-line">
              <Instagram size={16} /> @tabuhngopi
            </div>

            <div className="contact-line">
              <Phone size={16} /> WhatsApp Tabuh Ngopi
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="wordmark">
          Tabuh ngopi
        </a>

        <span>Jeda sejenak, pulihkan suasana.</span>

        <small>© {new Date().getFullYear()} Tabuh Ngopi</small>

        <button onClick={onOwner}>Owner portal ↗</button>
      </footer>

      <button className="owner-shortcut" onClick={onOwner}>
        Owner dashboard ↗
      </button>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onQty={qty}
        onCheckout={checkoutNow}
      />

      <ChatAssistant />

      {checkout && (
        <div
          className="modal-backdrop"
          onClick={() => !saving && setCheckout(false)}
        >
          <form
            className="checkout-modal"
            onClick={e => e.stopPropagation()}
            onSubmit={submitOrder}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setCheckout(false)}
              disabled={saving}
            >
              ×
            </button>

            <span className="eyebrow dark-eyebrow">
              ONE MORE STEP
            </span>

            <h2>Lengkapi pesanan</h2>

            <p className="muted">
              Pesanan harus dibayar sebelum dapat diproses.
            </p>

            <label>
              Nama lengkap

              <input
                required
                value={customer.name}
                onChange={e =>
                  setCustomer({
                    ...customer,
                    name: e.target.value,
                  })
                }
                placeholder="Nama kamu"
              />
            </label>

            <label>
              Nomor WhatsApp

              <input
                required
                type="tel"
                value={customer.phone}
                onChange={e =>
                  setCustomer({
                    ...customer,
                    phone: e.target.value,
                  })
                }
                placeholder="08xxxxxxxxxx"
              />
            </label>

            <label>
              Catatan pesanan <small>(opsional)</small>

              <textarea
                value={customer.note}
                onChange={e =>
                  setCustomer({
                    ...customer,
                    note: e.target.value,
                  })
                }
                placeholder="Contoh: less ice, no sugar..."
              />
            </label>

            <div className="checkout-total">
              <span>Total pembayaran</span>
              <b>{formatRupiah(total)}</b>
            </div>

            {error && <p className="payment-error">{error}</p>}

            <button
              className="btn btn-dark full"
              type="submit"
              disabled={saving}
            >
              {saving ? 'Menyiapkan pesanan...' : 'Lanjut ke pembayaran'}
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      )}

      {payment && (
        <div className="modal-backdrop">
          <div className="checkout-modal payment-modal">
            <span className="eyebrow dark-eyebrow">
              PAYMENT
            </span>

            <div className="payment-icon">
              <Clock3 size={34} />
            </div>

            <h2>Menunggu pembayaran</h2>

            <p className="muted">
              Pesanan kamu sudah dicatat, tetapi belum lunas.
              Owner belum dapat memproses pesanan ini.
            </p>

            <div className="checkout-total">
              <span>Nomor pesanan</span>
              <b>{orderId}</b>
            </div>

            <div className="checkout-total">
              <span>Total pembayaran</span>
              <b>{formatRupiah(total)}</b>
            </div>

            <div className="payment-notice">
              <Clock3 size={18} />
              <span>
                Pembayaran online belum tersedia. Pesanan ini belum
                dibayar dan belum dapat diproses.
              </span>
            </div>

            <button
              className="btn btn-dark full"
              type="button"
              onClick={closePayment}
            >
              Tutup
              <CheckCircle2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
