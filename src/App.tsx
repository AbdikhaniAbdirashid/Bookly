import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <header style={{ padding: '1rem', background: '#eee' }}>
        <nav>
          <Link to="/" style={{ marginRight: '1rem' }} >Hem</Link>
          <Link to="/books" style={{ marginRight: '1rem' }}>Böcker</Link>

          <Link to="/checkout" >kassa</Link>
        </nav>
      </header>

      <main style={{ padding: '1rem' }}>
        <Outlet />  
      </main>

      <footer style={{ padding: '1rem', background: '#eee' }}>
        ©2025
      </footer>
    </>
  )
}

export default App
