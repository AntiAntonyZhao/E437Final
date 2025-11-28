import LiquorList from './LiquorList';
export default function Bottles({ items, onAddToCart }) {
  return <LiquorList filter="bottle" items={items} onAddToCart={onAddToCart} />;
}
