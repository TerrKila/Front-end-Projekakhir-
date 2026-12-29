const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const VISITOR_ID_KEY = 'tabuh_ngopi_chat_visitor_id';
const SESSION_ID_KEY = 'tabuh_ngopi_chat_session_id';

function createVisitorId() {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === 'function') {
    return cryptoApi.randomUUID();
  }
  if (typeof cryptoApi?.getRandomValues !== 'function') {
    throw new Error('Browser tidak mendukung pembuatan ID aman untuk sesi chat.');
  }

  const bytes = cryptoApi.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join('-');
}

function getVisitorId() {
  let visitorId = localStorage.getItem(VISITOR_ID_KEY);
  if (!visitorId) {
    visitorId = createVisitorId();
    localStorage.setItem(VISITOR_ID_KEY, visitorId);
  }
  return visitorId;
}

async function request(endpoint, options) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      result.message || result.detail || 'Gagal menghubungi layanan chatbot.',
    );
    error.status = response.status;
    throw error;
  }

  return result;
}

async function createChatSession() {
  const result = await request('/chat/sessions', {
    method: 'POST',
    body: JSON.stringify({ visitorId: getVisitorId() }),
  });
  const sessionId = result?.data?.chatSessionId;
  if (sessionId == null) {
    throw new Error('ID sesi chat tidak ditemukan pada respons backend.');
  }
  localStorage.setItem(SESSION_ID_KEY, String(sessionId));
  return String(sessionId);
}

async function getOrCreateSession() {
  return localStorage.getItem(SESSION_ID_KEY) || createChatSession();
}

async function postMessage(sessionId, messageText) {
  return request(`/chat/sessions/${encodeURIComponent(sessionId)}/messages`, {
    method: 'POST',
    body: JSON.stringify({ messageText }),
  });
}

export async function sendChatMessage(messageText) {
  let sessionId = await getOrCreateSession();
  let result;

  try {
    result = await postMessage(sessionId, messageText);
  } catch (error) {
    if (error.status !== 404) throw error;
    localStorage.removeItem(SESSION_ID_KEY);
    sessionId = await createChatSession();
    result = await postMessage(sessionId, messageText);
  }

  const reply = result?.data?.reply;
  if (typeof reply !== 'string' || !reply.trim()) {
    throw new Error('Chatbot belum terhubung ke AI Service.');
  }
  return reply;
}
