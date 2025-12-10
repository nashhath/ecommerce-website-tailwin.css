
export default function Header({ cartCount, onCartClick, onLogout, currentPage, setCurrentPage }) {
  return (
    <header className="header">
      <h2>⚡ Electric Store</h2>
      <nav>
        <a className={currentPage === 'home' ? 'active' : ''} onClick={() => setCurrentPage('home')}>Home</a>
        <a className={currentPage === 'products' ? 'active' : ''} onClick={() => setCurrentPage('products')}>Products</a>
        <a className={currentPage === 'about' ? 'active' : ''} onClick={() => setCurrentPage('about')}>About</a>
        <a className={currentPage === 'contact' ? 'active' : ''} onClick={() => setCurrentPage('contact')}>Contact</a>
        <button className="cart-btn" onClick={onCartClick}>
          🛒 Cart ({cartCount})
        </button>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </nav>
    </header>
  )
}
