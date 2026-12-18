import { useState } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { sendChatMessage } from '../services/chatService';

const starter = [
  {
    from: 'bot',
    text: 'Halo! Selamat datang di Tabuh Ngopi. Ada yang bisa saya bantu? Kamu bisa tanya rekomendasi menu, rasa, harga, atau status pesanan.',
  },
];

function renderInlineFormatting(text) {
  return text.split(/(\*\*.+?\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );
}

function renderFormattedMessage(text) {
  const lines = text.replace(/[ \t]+(?=\d+\.\s+\*\*)/g, '\n').split('\n');
  const blocks = [];
  let paragraph = [];
  let list = [];
  let listType = '';

  function flushParagraph() {
    if (!paragraph.length) return;
    blocks.push(
      <p key={`paragraph-${blocks.length}`}>
        {paragraph.map((line, index) => (
          <span key={index}>
            {index > 0 && <br />}
            {renderInlineFormatting(line)}
          </span>
        ))}
      </p>,
    );
    paragraph = [];
  }

  function flushList() {
    if (!list.length) return;
    const List = listType === 'ordered' ? 'ol' : 'ul';
    blocks.push(
      <List key={`list-${blocks.length}`}>
        {list.map((item, index) => (
          <li key={index}>{renderInlineFormatting(item)}</li>
        ))}
      </List>,
    );
    list = [];
    listType = '';
  }

  lines.forEach((line) => {
    const orderedItem = line.match(/^\s*\d+\.\s+(.+)/);
    const unorderedItem = line.match(/^\s*[-*]\s+(.+)/);
    const item = orderedItem || unorderedItem;
    const nextListType = orderedItem ? 'ordered' : unorderedItem ? 'unordered' : '';

    if (item) {
      flushParagraph();
      if (listType && listType !== nextListType) flushList();
      listType = nextListType;
      list.push(item[1]);
    } else {
      flushList();
      if (line.trim()) paragraph.push(line);
      else flushParagraph();
    }
  });

  flushParagraph();
  flushList();
  return blocks;
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false),
    [messages, setMessages] = useState(starter),
    [value, setValue] = useState(''),
    [sending, setSending] = useState(false),
    [error, setError] = useState('');

  async function send(e) {
    e.preventDefault();
    if (sending || !value.trim()) return;

    const q = value.trim();
    setMessages((m) => [...m, { from: 'user', text: q }]);
    setValue('');
    setSending(true);
    setError('');

    try {
      const reply = await sendChatMessage(q);
      setMessages((m) => [...m, { from: 'bot', text: reply }]);
    } catch (sendError) {
      setError(sendError.message || 'Pesan gagal dikirim. Silakan coba lagi.');
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <button
        className="chat-fab"
        onClick={() => setOpen(!open)}
        aria-label="Buka AI assistant"
      >
        {open ? <X /> : <Sparkles />}
      </button>

      {open && (
        <section className="chat-panel">
          <header>
            <div className="chat-avatar">
              <Bot size={19} />
            </div>
            <div>
              <b>Tabuh Assistant</b>
              <small>
                <i /> {sending ? 'Sedang membalas' : 'Siap membantu'}
              </small>
            </div>
            <button className="icon-btn" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </header>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={'bubble ' + m.from}>
                {m.from === 'bot' ? renderFormattedMessage(m.text) : m.text}
              </div>
            ))}
          </div>

          <form onSubmit={send} className="chat-compose">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Tulis pesan..."
              maxLength={1000}
              disabled={sending}
              aria-label="Pesan untuk asisten"
            />
            <button aria-label="Kirim" disabled={sending || !value.trim()}>
              <Send size={17} />
            </button>
          </form>

          {error && <small className="chat-error" role="alert">{error}</small>}
          <small className="chat-disclaimer">
            Didukung AI Tabuh Ngopi
          </small>
        </section>
      )}
    </>
  );
}
