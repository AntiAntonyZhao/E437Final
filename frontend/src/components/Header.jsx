import './Header.css';

export default function Header({ title, onToggleSidebar, onAdminClick, onCartClick }) {
  
  return (
    <header className="navbar">
      <button className="navbar__toggle" onClick={onToggleSidebar}>
        ☰
      </button>
      <h1 className="navbar__title">{title}</h1>
      <div className="navbar__actions">
        <button className="navbar__cart-btn" onClick={onCartClick}>
          My Cart
        </button>
        <button className="navbar__admin-btn" onClick={onAdminClick}>
          Admin Functions
        </button>
      </div>
    </header>
  );
}
