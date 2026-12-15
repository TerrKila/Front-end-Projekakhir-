import {Plus,Star} from 'lucide-react';
import {formatRupiah} from '../data/menu';
export default function ProductCard({item,onAdd}){return <article className="product-card"><div className="product-photo">
    <img src={item.image} alt={item.name}/><span className="product-tag">{item.category}</span></div><div className="product-info"><div className="product-rating"><Star size={11} fill="currentColor"/> 4.9 <span>· Favorit</span></div><h3>{item.name}</h3><p>{item.desc}</p><div className="product-bottom"><b>{formatRupiah(item.price)}</b><button onClick={()=>onAdd(item)} aria-label={'Tambah '+item.name}><Plus size={17}/></button></div></div></article>}
