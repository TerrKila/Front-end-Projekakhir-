
import { useEffect,useRef, useState } from 'react';
import {
  ArrowLeft,
  LayoutDashboard,
  ClipboardList,
  History,
  Search,
  Bell,
  Clock3,
  CheckCircle2,
  ShoppingBag,
  TrendingUp,
  MoreHorizontal,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { formatRupiah } from '../data/menu';
import {
  getOrders,
  getOrderHistory,
  confirmOrderPayment,
  updateOrderStatus,
} from '../services/orderService';

const statuses = ['Baru', 'Diproses', 'Siap diambil', 'Selesai', 'Dibatalkan'];

function isPaid(order) {
  if (order.source === 'Website' || order.platform === 'Website') {
    return (
      order.paymentStatus === 'paid' ||
      order.payment_status === 'paid'
    );
  }

  return true;
}

function normalizeOrder(order) {
  return {
    ...order,
    source: order.source || order.platform || 'Website',
    customer:
      order.customer ||
      order.customerName ||
      order.customer_name ||
      'Pelanggan',
    createdAt:
      order.createdAt ||
      order.orderTime ||
      order.created_at ||
      new Date().toISOString(),
    note: order.note || order.notes || '',
    items: (order.items || []).map(item => ({
      ...item,
      name: item.name || item.productName || item.product_name || 'Menu',
      qty: Number(item.qty ?? item.quantity ?? 1),
      price: Number(item.price ?? item.unitPrice ?? item.unit_price ?? 0),
    })),
    total: Number(order.total ?? order.totalAmount ?? order.total_amount ?? 0),
  };
}

export default function OwnerDashboard({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState('Pesanan masuk');
  const [filter, setFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirmingPayment, setConfirmingPayment] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const previousOrderIds = useRef(new Set());
  const firstLoad = useRef(true);

  useEffect(() => {
    refresh();

    const interval = setInterval(() => {
      refresh();
    }, 15000);

    return () => clearInterval(interval);
  }, [tab]);

  async function refresh() {
  setLoading(true);

  try {
    const incomingData = await getOrders();

    const incomingOrders = (incomingData || [])
      .map(normalizeOrder);

    if (firstLoad.current) {
      previousOrderIds.current = new Set(
        incomingOrders.map(order => String(order.id))
      );

      firstLoad.current = false;
    } else {
      const newOrders = incomingOrders.filter(
        order => !previousOrderIds.current.has(String(order.id))
      );

      if (newOrders.length > 0) {
        setNotifications(current =>
          [
            ...newOrders,
            ...current,
          ].slice(0, 10)
        );

        previousOrderIds.current = new Set([
          ...previousOrderIds.current,
          ...incomingOrders.map(order => String(order.id)),
        ]);
      }
    }

    const data =
      tab === 'Riwayat pesanan'
        ? await getOrderHistory()
        : incomingData;

    setOrders((data || []).map(normalizeOrder));
  } catch (error) {
    console.error('Gagal mengambil pesanan:', error);
  } finally {
    setLoading(false);
  }
}

  async function changeStatus(id, status) {
    if (!selected || !isPaid(selected)) {
      alert('Pesanan belum lunas dan tidak dapat diproses.');
      return;
    }

    try {
      await updateOrderStatus(id, status);
      setSelected(current =>
        current?.id === id ? { ...current, status } : current
      );
      await refresh();
    } catch (error) {
      alert(error.message);
    }
  }

  async function markPaymentReceived() {
    if (confirmingPayment || !selected || selected.source !== 'Website' || isPaid(selected)) return;
    if (!window.confirm('Pastikan pembayaran pesanan ini sudah diterima. Lanjutkan?')) return;

    setConfirmingPayment(true);
    try {
      const updatedOrder = await confirmOrderPayment(selected.id);
      setSelected(updatedOrder);
      await refresh();
    } catch (error) {
      alert(error.message);
    } finally {
      setConfirmingPayment(false);
    }
  }

  const active = orders.filter(
    order => !['Selesai', 'Dibatalkan'].includes(order.status)
  );

  const history = orders.filter(
    order => ['Selesai', 'Dibatalkan'].includes(order.status)
  );

  const base = tab === 'Riwayat pesanan' ? history : active;

  const filtered = base.filter(order => {
    const source = order.source || '';

    return (
      (filter === 'Semua' || source === filter) &&
      `${order.customer} ${order.id} ${source}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  const revenue = orders
    .filter(order => order.status === 'Selesai')
    .reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="owner-app">
      <aside className="owner-sidebar">
        <a className="owner-brand" href="#">
          <span>
             <img src="/assets/logo-darkbrown.png" alt="Logo Tabuh Ngopi" />
            </span>
          <b>Tabuh ngopi</b>
          <small>OWNER SPACE</small>
        </a>

        <div className="owner-menu-label">WORKSPACE</div>

        <button
          className={tab === 'Ringkasan' ? 'selected' : ''}
          onClick={() => setTab('Ringkasan')}
        >
          <LayoutDashboard /> Ringkasan
        </button>

        <button
          className={tab === 'Pesanan masuk' ? 'selected' : ''}
          onClick={() => setTab('Pesanan masuk')}
        >
          <ClipboardList /> Pesanan masuk <em>{active.length}</em>
        </button>

        <button
          className={tab === 'Riwayat pesanan' ? 'selected' : ''}
          onClick={() => setTab('Riwayat pesanan')}
        >
          <History /> Riwayat pesanan
        </button>

        <div className="owner-sidebar-bottom">
          <div className="owner-help">
            <span>Butuh bantuan?</span>
            <p>Kelola pesanan jadi lebih mudah.</p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
            >
              Hubungi support ↗
            </a>
          </div>

          <button onClick={onBack}>
            <ArrowLeft /> Kembali ke website
          </button>
        </div>
      </aside>

      <main className="owner-main">
        <header className="owner-topbar">
          <div>
            <small>SELAMAT DATANG KEMBALI,</small>
            <h1>Owner Dashboard</h1>
          </div>

          <div className="owner-top-actions">
            <button
              className="icon-btn"
              onClick={refresh}
              title="Refresh"
              disabled={loading}
            >
              <RefreshCw size={18} />
            </button>

             <button
                className="notification-btn"
                onClick={() => setShowNotifications(!showNotifications)}
                title="Notifikasi"
              >
                <Bell size={18} />

                {notifications.length > 0 && <i />}
              </button>

              {showNotifications && (
                <div className="notification-panel">
                  <div className="notification-header">
                    <b>Notifikasi Pesanan</b>

                    <button
                      onClick={() => setNotifications([])}
                    >
                      Hapus semua
                    </button>
                  </div>

                  {notifications.length === 0 ? (
                    <p className="notification-empty">
                      Belum ada notifikasi baru.
                    </p>
                  ) : (
                    notifications.map((order, index) => (
                      <button
                        className="notification-item"
                        key={`${order.id}-${index}`}
                        onClick={() => {
                          setSelected(order);
                          setShowNotifications(false);
                        }}
                      >
                        <b>Pesanan baru masuk</b>

                        <span>
                          {order.customer} · {order.source}
                        </span>

                        <small>
                          {new Date(order.createdAt).toLocaleString('id-ID')}
                        </small>
                      </button>
                    ))
                  )}
                </div>
              )}

            <div className="owner-profile">
              <div>TN</div>
              <span>
                <b>Tabuh Owner</b>
                <small>Administrator</small>
              </span>
            </div>
          </div>
        </header>

        {tab === 'Ringkasan' ? (
          <>
            <div className="owner-welcome">
              <div>
                <span>OVERVIEW</span>
                <h2>Ringkasan operasional</h2>
                <p>Pantau performa pesanan Tabuh Ngopi hari ini.</p>
              </div>

              <button
                className="btn btn-dark"
                onClick={() => setTab('Pesanan masuk')}
              >
                Lihat pesanan <ArrowLeft size={15} />
              </button>
            </div>

            <div className="stats-grid">
              <Stat
                icon={<ShoppingBag />}
                label="Total pesanan aktif"
                value={active.length}
                hint="Perlu ditangani"
              />

              <Stat
                icon={<Clock3 />}
                label="Pesanan baru"
                value={orders.filter(order => order.status === 'Baru').length}
                hint="Menunggu konfirmasi"
              />

              <Stat
                icon={<CheckCircle2 />}
                label="Pesanan selesai"
                value={orders.filter(order => order.status === 'Selesai').length}
                hint="Terselesaikan"
              />

              <Stat
                icon={<TrendingUp />}
                label="Pendapatan"
                value={formatRupiah(revenue)}
                hint="Dari pesanan selesai"
              />
            </div>

            <div className="owner-content-card">
              <div className="card-title-row">
                <div>
                  <h3>Pesanan terbaru</h3>
                  <p>Pesanan yang sudah lunas dari seluruh channel.</p>
                </div>

                <button
                  className="text-link"
                  onClick={() => setTab('Pesanan masuk')}
                >
                  Lihat semua <ArrowLeft size={14} />
                </button>
              </div>

              <OrderTable
                orders={orders.slice(0, 4)}
                onSelect={setSelected}
              />
            </div>
          </>
        ) : (
          <>
            <div className="owner-page-intro">
              <div>
                <span className="eyebrow dark-eyebrow">
                  ORDER MANAGEMENT
                </span>

                <h2>{tab}</h2>

                <p>
                  {tab === 'Riwayat pesanan'
                    ? 'Semua pesanan yang telah selesai atau dibatalkan.'
                    : 'Pantau pesanan Website, GrabFood, dan Shopee.'}
                </p>
              </div>

              <div className="live-pill">
                <i /> {loading ? 'Memuat pesanan' : 'Data pesanan'}
              </div>
            </div>

            <div className="stats-inline">
              <div>
                <b>{base.length}</b>
                <span>
                  {tab === 'Riwayat pesanan'
                    ? 'Total riwayat'
                    : 'Pesanan perlu ditangani'}
                </span>
              </div>

              <div>
                <b>
                  {base.filter(order => order.source === 'GrabFood').length}
                </b>
                <span>GrabFood</span>
              </div>

              <div>
                <b>
                  {base.filter(order => order.source === 'Website').length}
                </b>
                <span>Website</span>
              </div>
            </div>

            <div className="owner-content-card">
              <div className="orders-toolbar">
                <div className="search-field">
                  <Search size={17} />

                  <input
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                    placeholder="Cari nama pelanggan / ID..."
                  />
                </div>

                <div className="filter-select">
                  <select
                    value={filter}
                    onChange={event => setFilter(event.target.value)}
                  >
                    <option>Semua</option>
                    <option>Website</option>
                    <option>GrabFood</option>
                    <option>Shopee</option>
                  </select>
                </div>
              </div>

              <OrderTable
                orders={filtered}
                onSelect={setSelected}
              />
            </div>
          </>
        )}

        <footer className="owner-footer">
          Tabuh Ngopi Owner Space
          <span>Frontend · Menunggu integrasi backend pembayaran</span>
        </footer>
      </main>

      {selected && (
        <div
          className="detail-backdrop"
          onClick={() => setSelected(null)}
        >
          <aside
            className="order-detail"
            onClick={event => event.stopPropagation()}
          >
            <div className="detail-head">
              <div>
                <small>ORDER DETAIL</small>
                <h2>{selected.id}</h2>
              </div>

              <button
                className="icon-btn"
                type="button"
                aria-label="Tutup detail pesanan"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
            </div>

            <div className="detail-content">
              <div className="detail-status">
                <span
                  className={
                    'status status-' +
                    selected.status.toLowerCase().replaceAll(' ', '-')
                  }
                >
                  {selected.status}
                </span>

                <span>
                  {new Date(selected.createdAt).toLocaleString('id-ID')}
                </span>
              </div>

              <div className="detail-section">
                <small>RINCIAN ITEM</small>

                {selected.items.map((item, index) => (
                  <div className="detail-item" key={index}>
                    <span>
                      {item.name} <b>× {item.qty}</b>
                    </span>

                    <strong>
                      {formatRupiah(item.qty * item.price)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="detail-section">
                <small>PELANGGAN</small>
                <h3>{selected.customer}</h3>
                <p>{selected.phone}</p>
              </div>

              <div className="detail-section">
                <small>SUMBER PESANAN</small>
                <h3>{selected.source}</h3>
              </div>

              <div className="detail-section">
                <small>STATUS PEMBAYARAN</small>
                <h3>{isPaid(selected) ? 'Lunas' : 'Menunggu pembayaran'}</h3>
              </div>

              {selected.note && (
                <div className="detail-section">
                  <small>CATATAN</small>
                  <p>{selected.note}</p>
                </div>
              )}
            </div>

            <div className="detail-actions">
              <div className="detail-total">
                <span>Total pesanan</span>
                <b>{formatRupiah(selected.total)}</b>
              </div>

              {selected.source === 'Website' && !isPaid(selected) && (
                <div className="detail-section">
                  <small>PEMBAYARAN MANUAL</small>
                  <p>Konfirmasi hanya setelah pembayaran benar-benar diterima.</p>
                  <button
                    className="btn btn-dark full"
                    type="button"
                    onClick={markPaymentReceived}
                    disabled={confirmingPayment}
                  >
                    {confirmingPayment ? 'Menyimpan konfirmasi...' : 'Konfirmasi pembayaran diterima'}
                  </button>
                </div>
              )}

              <div className="detail-section">
                <small>UBAH STATUS</small>

                <select
                  value={selected.status}
                  onChange={event =>
                    changeStatus(selected.id, event.target.value)
                  }
                  disabled={
                    !isPaid(selected) ||
                    ['Selesai', 'Dibatalkan'].includes(selected.status)
                  }
                >
                  {statuses.map(status => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>

              <a
                className="whatsapp-link"
                href={`https://wa.me/${(selected.phone || '').replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
              >
                Hubungi pelanggan <ExternalLink size={15} />
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Stat({ icon, label, value, hint }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <span>{label}</span>
      <b>{value}</b>
      <small>{hint}</small>
    </div>
  );
}

function OrderTable({ orders, onSelect }) {
  return (
    <div className="table-wrap">
      <table className="orders-table">
        <thead>
          <tr>
            <th>ID PESANAN</th>
            <th>PELANGGAN</th>
            <th>SUMBER</th>
            <th>WAKTU</th>
            <th>TOTAL</th>
            <th>STATUS</th>
            <th />
          </tr>
        </thead>

        <tbody>
          {orders.map(order => (
            <tr
              key={order.id}
              onClick={() => onSelect(order)}
            >
              <td>
                <b>{order.id}</b>
              </td>

              <td>
                <b>{order.customer}</b>
                <small>
                  {order.items.reduce((sum, item) => sum + item.qty, 0)} item
                </small>
              </td>

              <td>
                <span
                  className={
                    'source source-' + order.source.toLowerCase()
                  }
                >
                  {order.source}
                </span>
              </td>

              <td>
                {new Date(order.createdAt).toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}

                <small>
                  {new Date(order.createdAt).toLocaleDateString('id-ID')}
                </small>
              </td>

              <td>
                <b>{formatRupiah(order.total)}</b>
              </td>

              <td>
                <span
                  className={
                    'status status-' +
                    order.status.toLowerCase().replaceAll(' ', '-')
                  }
                >
                  {order.status}
                </span>
              </td>

              <td>
                <MoreHorizontal size={18} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && (
        <div className="empty-orders">
          <ShoppingBag />
          <b>Belum ada pesanan</b>
          <span>Pesanan yang sudah lunas akan tampil di sini.</span>
        </div>
      )}
    </div>
  );
}
