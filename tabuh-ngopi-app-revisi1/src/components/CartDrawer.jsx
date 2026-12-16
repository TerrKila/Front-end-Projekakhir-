import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatRupiah } from '../data/menu';

export default function CartDrawer({ open, onClose, cart, onQty, onCheckout }) {
  const entries = Object.values(cart);
  const count = entries.reduce((s, x) => s + x.qty, 0);
  const total = entries.reduce((s, x) => s + x.qty * x.price, 0);

  return (
    <>
      <div
        className={'drawer-backdrop ' + (open ? 'show' : '')}
        onClick={onClose}
      />

      <aside className={'cart-drawer ' + (open ? 'open' : '')}>
        <div className="drawer-head">
          <div>
            <small>KERANJANG KAMU</small>
            <h2>
              Pesanan Saya <span>({count})</span>
            </h2>
          </div>

          <button className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={42} />
            <h3>Keranjang masih kosong</h3>
            <p>Yuk pilih minuman favoritmu.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {entries.map((x) => (
                <div className="cart-line" key={x.id}>
                  <img src={x.image} alt="" />

                  <div className="cart-line-info">
                    <b>{x.name}</b>
                    <small>{formatRupiah(x.price)}</small>

                    <div className="qty-control">
                      <button onClick={() => onQty(x.id, -1)}>
                        <Minus size={13} />
                      </button>
                      <span>{x.qty}</span>
                      <button onClick={() => onQty(x.id, 1)}>
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <strong>{formatRupiah(x.price * x.qty)}</strong>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <b>{formatRupiah(total)}</b>
              </div>

              <small>Belum termasuk ongkos kirim (jika ada).</small>

              <button className="btn btn-dark full" onClick={onCheckout}>
                Lanjutkan Pesanan <ArrowRight size={16} />
              </button>

              {count > 10 && (
                <p className="bulk-note">
                  Pesanan lebih dari 10 item akan diarahkan ke WhatsApp.
                </p>
              )}
            </div>
          </>
        )}
      </aside>
    </>
  );
}
