import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import BookList from './Components/Booklist.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BookList />
  </StrictMode>,
)
