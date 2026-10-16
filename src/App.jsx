import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'


import SorryMojo from './pages/SorryMojo'
import PunchGame from './pages/PunchGame'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      
      <Route path="/sorryMoulshree" element={<SorryMojo />} />
      <Route path="/punch-HIM" element={<PunchGame />} />
    </Routes>
  )
}
