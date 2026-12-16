import { useState } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';

const starter = [
  {
    from: 'bot',
    text: 'Halo! Selamat datang di Tabuh Ngopi ☕ Ada yang bisa saya bantu? Kamu bisa tanya rekomendasi menu, rasa, atau harga.',
  },
];

export default function ChatAssistant() {
  const [open, setOpen] = useState(false),
    [messages, setMessages] = useState(starter),
    [value, setValue] = useState('');

  function send(e) {
    e.preventDefault();
    if (!value.trim()) return;

    const q = value.trim();
    setMessages((m) => [...m, { from: 'user', text: q }]);
    setValue('');

    let answer =
      'Terima kasih sudah bertanya! Untuk informasi lebih detail, kamu bisa melihat menu kami atau menghubungi tim Tabuh Ngopi melalui WhatsApp.';

    if (/matcha/i.test(q))
      answer =
        'Kalau suka rasa creamy dan earthy, coba Brown Sugar Matcha Latte atau Butterscotch Matcha Latte kami. Keduanya tersedia dengan harga Rp20.000.';
    else if (/kopi|coffee|espresso/i.test(q))
      answer =
        'Untuk pilihan kopi, kamu bisa mencoba Coffee Americano (Rp10.000), Coffee Latte (Rp15.000), atau Brown Sugar Coffee Latte (Rp15.000).';
    else if (/jam|buka|lokasi|alamat/i.test(q))
      answer =
        'Untuk jam operasional dan lokasi terbaru, silakan cek bagian Kontak di website atau hubungi kami melalui WhatsApp.';

    setTimeout(() => setMessages((m) => [...m, { from: 'bot', text: answer }]), 350);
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
                <i /> Siap membantu
              </small>
            </div>
            <button className="icon-btn" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </header>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={'bubble ' + m.from}>
                {m.text}
              </div>
            ))}
          </div>

          <form onSubmit={send} className="chat-compose">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Tulis pesan..."
            />
            <button aria-label="Kirim">
              <Send size={17} />
            </button>
          </form>

          <small className="chat-disclaimer">
            Demo assistant · sambungkan AI API milikmu nanti
          </small>
        </section>
      )}
    </>
  );
}
