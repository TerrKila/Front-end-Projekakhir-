import { useState } from 'react';
import { Minus, Plus, ShoppingBasket, Star } from 'lucide-react';
import { formatRupiah } from '../data/menu';

const rating = {
  Coffee: '4.8',
  Matcha: '4.9',
  'Non Coffee': '4.7',
};

export default function ProductCard({ item, onAdd }) {
  const [qty, setQty] = useState(1);
  const tone = item.category === 'Matcha' ? 'tn-card--green' : 'tn-card--brown';

  return (
    <article className={`tn-card ${tone}`}>
      <div className="tn-card__photo">
        <img src={item.image} alt={item.name} loading="lazy" />
      </div>

      <h3>{item.name}</h3>

      <div className="tn-card__rating">
        <Star size={11} fill="currentColor" /> {rating[item.category] || '4.8'}
        <span>(60+)</span>
      </div>

      <p>{item.desc}</p>

      <b className="tn-card__price">
        {formatRupiah(item.price).replace(/\s/g, ' ')}
      </b>

      <div className="tn-card__actions">
        <div className="tn-stepper">
          <button
            type="button"
            aria-label="Kurangi"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Minus size={11} />
          </button>
          <span>{qty}</span>
          <button
            type="button"
            aria-label="Tambah"
            onClick={() => setQty((q) => q + 1)}
          >
            <Plus size={11} />
          </button>
        </div>

        <button
          type="button"
          className="tn-card__add"
          aria-label={'Tambah ' + item.name + ' ke keranjang'}
          onClick={() => {
            onAdd(item, qty);
            setQty(1);
          }}
        >
          <ShoppingBasket size={15} />
        </button>
      </div>
    </article>
  );
}
