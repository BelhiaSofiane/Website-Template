import { Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage'
import ScrollToTop from './components/ScrollToTop'
import StarterDemo from './demos/starter/StarterDemo'
import StandardDemo from './demos/standard/StandardDemo'
import AdvancedDemo from './demos/advanced/AdvancedDemo'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/demo/starter" element={<StarterDemo />} />
        <Route path="/demo/standard/*" element={<StandardDemo />} />
        <Route path="/demo/advanced/*" element={<AdvancedDemo />} />
      </Routes>
    </>
  )
}

export default App
