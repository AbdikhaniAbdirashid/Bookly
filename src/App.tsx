import { Outlet, Link } from 'react-router-dom'
import './App.css'
import { useCart } from "./Context/CartContext";

function App() {
  const { cart } = useCart();

  return (
    <>
      <header className="header">
        <nav className="navbar">
          <Link to="/" className="nav-link">Hem</Link>
          <Link to="/books" className="nav-link">Böcker</Link>
          <Link to="/cart" className="nav-link">
            Kundvagn ({cart.length})
          </Link>
          <Link to="/checkout" className="nav-link">Kassa</Link>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        © 2025 Bookly
      </footer>
    </>
  )
}

export default App
