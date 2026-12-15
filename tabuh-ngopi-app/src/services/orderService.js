
const API_BASE_URL = 'http://localhost:3000/api';
const STORAGE_KEY = 'tabuh_ngopi_orders';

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
  return (
    order.paymentStatus === 'paid' ||
    order.payment_status === 'paid'
  );
}


async function request(endpoint, options = {}) {
  const token = localStorage.getItem('tabuh_ngopi_owner_token');

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || 'Gagal mengambil data dari server.'
    );
  }

  return result;
}


export async function getOrders() {
  let backendOrders = [];

  try {
    const result = await request('/orders');
    backendOrders = (result.data || []).filter(isPaid);
  } catch (error) {
    console.warn(error.message);
  }

  const localOrders = getLocalOrders().filter(
    order =>
      isPaid(order) &&
      !['Selesai', 'Dibatalkan'].includes(order.status)
  );

  return [...localOrders, ...backendOrders];
}

export async function getOrderHistory() {
  let backendOrders = [];

  try {
    const result = await request('/orders/history');
    backendOrders = (result.data || []).filter(isPaid);
  } catch (error) {
    console.warn(error.message);
  }

  const localHistory = getLocalOrders().filter(
    order =>
      isPaid(order) &&
      ['Selesai', 'Dibatalkan'].includes(order.status)
  );

  return [...localHistory, ...backendOrders];
}

export async function getOrderDetail(id) {
  const localOrder = getLocalOrders().find(
    order => String(order.id) === String(id)
  );

  if (localOrder) return localOrder;

  const result = await request(
    `/orders/${encodeURIComponent(id)}`
  );

  return result.data;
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
      status: 'success',
      data: localOrders[index],
    };
  }

  return request(`/orders/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function saveOrder(order) {
  const orders = getLocalOrders();

  const newOrder = {
    ...order,
    source: 'Website',
    status: 'Menunggu Pembayaran',
    paymentStatus: 'pending',
    paymentMethod: null,
  };

  orders.unshift(newOrder);
  setLocalOrders(orders);

  return newOrder;
}
