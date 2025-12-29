import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <header style={{ padding: '1rem', background: '#eee' }}>
        <nav>
          <Link to="/" style={{ marginRight: '1rem' }}>Books</Link>
          <Link to="/home">Home</Link>
        </nav>
      </header>

      <main style={{ padding: '1rem' }}>
        <Outlet />  {/* Child routes render here */}
      </main>

      <footer style={{ padding: '1rem', background: '#eee' }}>
        ©2025
      </footer>
    </>
  )
}

export default App
