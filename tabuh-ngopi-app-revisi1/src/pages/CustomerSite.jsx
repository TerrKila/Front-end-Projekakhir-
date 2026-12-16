
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ShoppingBasket,
  Clock3,
  MapPin,
  Facebook,
  Menu,
  X,
  Phone,
  CheckCircle2,
  Star,
  Coffee,
  Leaf,
  Heart,
  Award,
} from 'lucide-react';
import { menuItems, formatRupiah } from '../data/menu';
import ProductCard from '../components/ProductCard';
import CartDrawer from '../components/CartDrawer';
import ChatAssistant from '../components/ChatAssistant';
import { saveOrder } from '../services/orderService';

const WA_NUMBER = '6281234567890';
const CART_STORAGE_KEY = 'tabuh_ngopi_customer_cart';

export default function CustomerSite({ onOwner }) {
  const [cart, setCart] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY)
    ) || {};
  } catch {
    return {};
  }
});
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
  const [navOpen, setNavOpen] = useState(false);
  useEffect(() => {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(cart)
  );
}, [cart]);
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

  const popular = useMemo(
  () =>
    menuItems.filter(item =>
      ['butterscotch coffee latte', 'brown sugar coffee latte'].includes(
        item.name.toLowerCase()
      )
    ),
  []
);

  function add(item, amount = 1) {
    setCart(prev => ({
      ...prev,
      [item.id]: {
        ...item,
        qty: (prev[item.id]?.qty || 0) + amount,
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

      if (next[id].qty <= 0) delete next[id];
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

    setError('');
    setCartOpen(false);
    setCheckout(true);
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
    <div className="customer-site tn-site">
      <header className="tn-nav">
        <a href="#home" className="tn-nav__brand">
          <img src="/assets/Name-cream.png" alt="Tabuh Ngopi" />
        </a>

        <button
          type="button"
          className="tn-nav__mobile-toggle"
          aria-label={navOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={navOpen}
          aria-controls="customer-navigation"
          onClick={() => setNavOpen(open => !open)}
        >
          {navOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          id="customer-navigation"
          className={`tn-nav__links ${navOpen ? 'is-open' : ''}`}
          aria-label="Navigasi utama"
        >
          <a href="#home" onClick={() => setNavOpen(false)}>BERANDA</a>
          <a href="#popular" onClick={() => setNavOpen(false)}>POPULER</a>
          <a href="#menu" onClick={() => setNavOpen(false)}>MENU</a>
          <a href="#about" onClick={() => setNavOpen(false)}>TENTANG KAMI</a>
          <a href="#contact" onClick={() => setNavOpen(false)}>KONTAK</a>
        </nav>

        <div className="tn-nav__actions">
          <img
            className="tn-nav__logo"
            src="/assets/logo-greenlight.png"
            alt="logo_tabuhngopi"
          />
          <button
            className="tn-nav__cart"
            onClick={() => setCartOpen(true)}
            aria-label="Keranjang"
          >
            <ShoppingBasket size={16} />
            {count > 0 && <em>{count}</em>}
          </button>
          <a href="#menu"
            className="tn-pill tn-pill--brown"
          >
            Order now <ShoppingBasket size={15} />
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="tn-hero">
          <div className="tn-hero__overlay" />

          <div className="tn-hero__copy">
            <span className="tn-hero__eyebrow">
              A LITTLE BREAK, A BETTER MOOD
            </span>
            <h1>
              JEDA SEJENAK
              <i>PULIHKAN SUASANA</i>
            </h1>
            <p>
              Lepaskan lelah dan penat dengan racikan kopi dan matcha
              terbaik kami.
            </p>
            <div className="tn-hero__ctas">
              <a href="#menu" className="tn-pill tn-pill--cream">
                Order now <ShoppingBasket size={13} />
              </a>
              <a href="#popular" className="tn-pill tn-pill--outline">
                Explore Menu <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </section>

        <div className="tn-popular-ribbon" aria-label="Keunggulan Tabuh Ngopi">
          <span><i>✦</i> FRESHLY BREWED</span>
          <span><i>✦</i> MADE WITH LOVE</span>
          <span><i>✦</i> COFFEE & MATCHA MOMENTS</span>
          <span><i>✦</i> ENJOY YOUR DAY</span>
        </div>

        <section className="tn-benefits" aria-label="Keunggulan Tabuh Ngopi">
          <article><span className="tn-benefits__icon"><Coffee size={27} /></span><h3>Racikan Berkualitas</h3><p>Kopi dan matcha pilihan, diracik dengan sepenuh hati.</p></article>
          <article><span className="tn-benefits__icon"><Leaf size={27} /></span><h3>Bahan Pilihan</h3><p>Bahan segar untuk rasa yang konsisten di setiap gelas.</p></article>
          <article><span className="tn-benefits__icon"><Award size={27} /></span><h3>Dibuat Fresh</h3><p>Setiap pesanan disiapkan saat kamu memesannya.</p></article>
          <article><span className="tn-benefits__icon"><Heart size={27} /></span><h3>Teman Waktu Jeda</h3><p>Temukan rasa nyaman dalam momen sederhana.</p></article>
        </section>

        <section id="popular" className="tn-popular">
          <div className="tn-popular__intro">
            <span className="tn-section-eyebrow">PILIHAN FAVORIT</span>
            <h2>Popular<br /><i>Drinks</i></h2>
            <p>Temukan minuman favorit yang dibuat fresh untuk menemani waktu jedamu.</p>
            <a href="#menu" className="tn-popular__cta">Lihat Semua Menu <ArrowRight size={15} /></a>
            <span className="tn-popular__note">COFFEE · MATCHA · GOOD MOOD</span>
          </div>
          <div className="tn-popular__products">
            {popular.map(item => (
              <div className="tn-popular__item" key={item.id}>
                <span className="tn-popular__label"><Star size={11} fill="currentColor" /> Favorit</span>
                <ProductCard item={item} onAdd={add} />
              </div>
            ))}
          </div>
        </section>

        
{/*
        <div className="tn-section-divider" aria-hidden="true">
          <span>✦</span>
          <i />
          <span><img className="section-divider_name"
            src="/assets/name-greenlight.png"
            alt="tabuhngopi"/></span>
          <i />
          <span>✦</span>
          <i />
          <span><img className="section-divider_name"
            src="/assets/name-greenlight.png"
            alt="tabuhngopi"/></span>
          <i />
          <span>✦</span>
          <i />
          <span><img className="section-divider_name"
            src="/assets/name-greenlight.png"
            alt="tabuhngopi"/></span>
          <i />
          <span>✦</span><i />
          <span><img className="section-divider_name"
            src="/assets/name-greenlight.png"
            alt="tabuhngopi"/></span>
          <i /><span>✦</span>
          <i />
          <span><img className="section-divider_name"
            src="/assets/name-greenlight.png"
            alt="tabuhngopi"/></span>
          <i />
          <span>✦</span>
        </div>
        */}

        <section id="menu" className="tn-menu">
          <div className="tn-section-heading tn-section-heading--menu">
            <div>
              <span className="tn-section-eyebrow">FIND YOUR FAVORITE</span>
              <h2>Explore Our <i>Menu</i></h2>
              <p>Temukan minuman yang cocok untuk menemani harimu.</p>
            </div>
          </div>

          <div className="tn-filters">
            {['Semua', 'Coffee', 'Matcha', 'Non Coffee'].map(category => (
              <button
                key={category}
                className={filter === category ? 'active' : ''}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="tn-grid">
            {shown.map(item => (
              <ProductCard key={item.id} item={item} onAdd={add} />
            ))}
          </div>

          {shown.length === 0 && (
            <p className="tn-empty-menu">Menu belum tersedia untuk kategori ini.</p>
          )}

          <p className="tn-menu__note">
            Harga dapat berubah sewaktu-waktu. Ketersediaan menu mengikuti stok harian.
          </p>
        </section>

        <section id="about" className="tn-about">
          <div className="tn-about__copy">
            <span className="tn-section-eyebrow">A PLACE TO TAKE A BREAK</span>
            <h2>Lebih dari Sekadar Kopi, <i>Ini Waktumu.</i></h2>
            <p>
              Tabuh Ngopi hadir untuk menemani jeda kecil di tengah
              kesibukanmu. Dari kopi yang hangat hingga matcha yang
              menenangkan, setiap gelas diracik untuk menghadirkan
              suasana yang lebih baik.
            </p>
            <a href="#menu" className="tn-pill tn-pill--cream">
              Temukan menu favorit <ArrowRight size={13} />
            </a>
          </div>
          <div className="tn-about__decoration">
            <img src="/assets/logo-greenlight.png" alt="Tabuh Ngopi" />
            <span>Jeda sejenak, pulihkan suasana.</span>
          </div>
        </section>

        <section id="contact" className="tn-contact">
          <div>
            <span className="tn-section-eyebrow">LET'S CONNECT</span>
            <h2>Temukan jedamu <i>di Tabuh Ngopi.</i></h2>
            <p>
              Punya pertanyaan atau ingin pesan untuk acara spesial?
              Kami siap menyambutmu.
            </p>
            <a
              className="tn-pill tn-pill--brown"
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={14} /> Hubungi kami
            </a>
          </div>

          <div className="tn-contact__card">
            <MapPin />
            <h3>Visit our corner</h3>
            <p>
              <a href="https://www.google.com/maps/place/TabuhNgopi/@-6.8889824,108.5000585,17z/data=!3m1!4b1!4m6!3m5!1s0x2e6f19fcd5774de9:0xa4a6719c7bf3c056!8m2!3d-6.8889824!4d108.5000585!16s%2Fg%2F11ft_6vlf3?entry=ttu&g_ep=EgoyMDI2MTAxOC4wIKXMDSoASAFQAw%3D%3D">Jl. Desa Sangkanurip, Dusun Pahing, RT.007/RW.003, Sangkanhurip, Kecamatan Cigandamekar, Kabupaten Kuningan, Jawa Barat</a>
            </p>
            <span><Facebook size={15} />sangkanaquaticc@gmail.com</span>
            <span><Phone size={15} /> WhatsApp Tabuh Ngopi</span>
          </div>
        </section>
      </main>

      <footer className="tn-footer">
        <img src="/assets/Name-cream.png" alt="Tabuh Ngopi" />
        <span>Jeda sejenak, pulihkan suasana.</span>
        <small>© {new Date().getFullYear()} Tabuh Ngopi</small>
        <button onClick={onOwner}>Owner portal ↗</button>
      </footer>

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
          style={{
            display: 'flex',
            visibility: 'visible',
            opacity: 1,
            zIndex: 99999
          }}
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

            <span className="eyebrow dark-eyebrow">ONE MORE STEP</span>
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
                  setCustomer({ ...customer, name: e.target.value })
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
                  setCustomer({ ...customer, phone: e.target.value })
                }
                placeholder="08xxxxxxxxxx"
              />
            </label>

            <label>
              Catatan pesanan <small>(opsional)</small>
              <textarea
                value={customer.note}
                onChange={e =>
                  setCustomer({ ...customer, note: e.target.value })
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
         <div
    className="modal-backdrop"
    style={{
      display: 'flex',
      visibility: 'visible',
      opacity: 1,
      zIndex: 99999
    }}>
          <div className="checkout-modal payment-modal">
            <span className="eyebrow dark-eyebrow">PAYMENT</span>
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
              Tutup <CheckCircle2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
