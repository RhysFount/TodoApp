import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'
 
// Main App structure
function App() {
  return (
    <div className="app">
      {/* Navbar visible on all pages */}
      <Navbar />
 
      {/* Define routes for navigation */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}
 
export default App
 
 