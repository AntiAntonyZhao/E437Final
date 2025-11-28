import LiquorList from './LiquorList';
export default function Packs({ items, onAddToCart }) {
  return <LiquorList filter="pack" items={items} onAddToCart={onAddToCart} />;
}
