import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import Home from './App.jsx'
import "./styles/home.css";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
     
  </StrictMode>,
)

