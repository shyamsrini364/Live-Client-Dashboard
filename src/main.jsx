import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App.jsx'
import SampleDataPage from './pages/SampleDataPage.jsx'
import { ScenarioProvider } from './context/ScenarioContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ScenarioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/sample-data" element={<SampleDataPage />} />
        </Routes>
      </BrowserRouter>
    </ScenarioProvider>
  </React.StrictMode>
)
