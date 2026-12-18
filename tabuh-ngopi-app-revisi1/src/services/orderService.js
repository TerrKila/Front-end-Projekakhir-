
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const STORAGE_KEY = 'tabuh_ngopi_orders';
const TOKEN_KEY = 'tabuh_ngopi_owner_token';

const STATUS_TO_API = {
  Baru: 'ACCEPTED',
  Diproses: 'PROCESSING',
  'Siap diambil': 'READY_FOR_COLLECTION',
  Selesai: 'DELIVERED',
  Dibatalkan: 'CANCELLED',
};

function getLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function setLocalOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function isPaid(order) {
  if (
    order.source === 'Website' ||
    order.platform === 'Website'
  ) {
    return (
      order.paymentStatus === 'paid' ||
      order.payment_status === 'paid'
    );
  }

  // Pesanan GrabFood berasal dari sistem mitra.
  return order.platform === 'GrabFood' ||
    order.source === 'grabfood' ||
    order.source === 'GrabFood';
}

function normalizeBackendOrder(order) {
  const customer = order.customer || {};
  const backendId = order.orderId || order.orderNumber;
  const platform = order.platform || order.source || 'GrabFood';

  const statusMap = {
    PENDING_PAYMENT: 'Menunggu Pembayaran',
    ACCEPTED: 'Baru',
    ALLOCATING: 'Diproses',
    PROCESSING: 'Diproses',
    READY_FOR_COLLECTION: 'Siap diambil',
    DELIVERED: 'Selesai',
    CANCELLED: 'Dibatalkan',
  };

  return {
    ...order,
    id: backendId || order.id,
    backendId,
    source: platform,
    platform,
    paymentStatus: order.paymentStatus || order.payment_status || 'paid',
    customer:
      typeof customer === 'string'
        ? customer
        : customer.name || 'Pelanggan',
    phone:
      typeof customer === 'object'
        ? customer.phone || customer.phones || ''
        : order.phone || '',
    createdAt: order.orderTime || order.created_at || new Date().toISOString(),
    note: order.notes || order.note || '',
    status: statusMap[order.status] || order.status,
    items: (order.items || []).map(item => ({
      ...item,
      name: item.name || 'Menu',
      qty: Number(item.quantity ?? item.qty ?? 1),
      price: Number(item.unitPrice ?? item.price ?? 0),
    })),
    total: Number(order.total || 0),
  };
}

async function request(endpoint, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || result.error || 'Gagal mengambil data dari server.'
    );
  }

  return result;
}

async function fetchBackendOrders(endpoint) {
  const result = await request(endpoint);

  if (!result.success || !Array.isArray(result.data)) {
    throw new Error('Format respons pesanan backend tidak sesuai.');
  }

  return result.data.map(normalizeBackendOrder);
}

export async function getOrders() {
  const [backendOrders, localOrders] = await Promise.all([
    fetchBackendOrders('/orders'),
    Promise.resolve(
      getLocalOrders().filter(
        order =>
          !['Selesai', 'Dibatalkan'].includes(order.status)
      )
    ),
  ]);

  return [...localOrders, ...backendOrders];
}

export async function getOrderHistory() {
  const [backendOrders, localOrders] = await Promise.all([
    fetchBackendOrders('/orders/history'),
    Promise.resolve(
      getLocalOrders().filter(
        order =>
          ['Selesai', 'Dibatalkan'].includes(order.status)
      )
    ),
  ]);

  return [...localOrders, ...backendOrders];
}

export async function getOrderDetail(id) {
  const localOrder = getLocalOrders().find(
    order => String(order.id) === String(id)
  );

  if (localOrder) return localOrder;

  const result = await request(
    `/orders/${encodeURIComponent(id)}`
  );

  return normalizeBackendOrder(result.data);
}

export async function updateOrderStatus(id, status) {
  const localOrders = getLocalOrders();

  const index = localOrders.findIndex(
    order => String(order.id) === String(id)
  );

  if (index !== -1) {
    if (!isPaid(localOrders[index])) {
      throw new Error('Pesanan belum lunas dan tidak dapat diproses.');
    }

    localOrders[index] = {
      ...localOrders[index],
      status,
    };

    setLocalOrders(localOrders);

    return {
      success: true,
      data: localOrders[index],
    };
  }

  const backendOrder = await getOrderDetail(id);
  const backendId = backendOrder.backendId;

  if (!backendId) {
    throw new Error('ID pesanan backend tidak ditemukan.');
  }

  const apiStatus = STATUS_TO_API[status];

  if (!apiStatus) {
    throw new Error('Status pesanan tidak dikenali.');
  }

  const result = await request(
    `/orders/${encodeURIComponent(backendId)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status: apiStatus }),
    }
  );

  return {
    ...result,
    data: normalizeBackendOrder(result.data),
  };
}

export async function saveOrder(order) {
  const result = await request('/orders', {
    method: 'POST',
    body: JSON.stringify({
      customer: order.customer,
      items: order.items.map(item => ({
        id: item.id,
        quantity: item.qty,
      })),
      notes: order.note,
    }),
  });

  if (!result.success || !result.data) {
    throw new Error('Backend tidak mengembalikan pesanan yang dibuat.');
  }

  return normalizeBackendOrder(result.data);
}
