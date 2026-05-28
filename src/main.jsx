import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// 1. Import your Provider
import { AppProvider } from './context/AppContext.jsx' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Wrap the App component here */}
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>,
)