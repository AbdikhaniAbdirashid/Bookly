import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Books from './Pages/Books.jsx'
import Home from './Pages/Home.jsx'
import Bookdetails from './Components/Bookdetails.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,  // Layout
    errorElement: <div>404 Not Found</div>,
    children: [
      { index: true, element: <Books /> },  
      {path: "books/:bookId", element: <Bookdetails/>},
      { path: "home", element: <Home /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
