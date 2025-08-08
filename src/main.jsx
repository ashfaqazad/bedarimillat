import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "@fontsource/noto-nastaliq-urdu"; // Imports the default weight (400)
// Or, to specify a weight:
// import "@fontsource/noto-nastaliq-urdu/400.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
