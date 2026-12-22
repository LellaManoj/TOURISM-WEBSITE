import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Contact from './pages/Contact'
import DestinationDetails from './pages/DestinationDetails'
import Destinations from './pages/Destinations'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/destination/goa" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destination/:destinationId" element={<DestinationDetails />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
