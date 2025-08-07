import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import { LandingPage } from './pages/LandingPage'
import { UserProfilePage } from './pages/UserProfilePage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="landing" element={<LandingPage />} />
          <Route path="profile" element={<UserProfilePage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
