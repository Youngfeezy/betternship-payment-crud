import { Routes, Route } from 'react-router-dom'
import Payment from './pages/Payments'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Payment />} />
    </Routes>
  )
}

export default App
