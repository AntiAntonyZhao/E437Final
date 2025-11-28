import LiquorList from './LiquorList';
export default function Cans({ items, onAddToCart }) {
  return <LiquorList filter="can" items={items} onAddToCart={onAddToCart} />;
}
