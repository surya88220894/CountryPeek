import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import CountryDetails from './pages/CountryDetails'
import Favourites from './pages/Favourites'

import Header from './components/Header'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* Country details page */}
        <Route path="/country/:cca3" element={<CountryDetails />} />

        {/* Favourites page */}
        <Route path="/favourites" element={<Favourites />} />

        {/* fallback route (optional but good practice) */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App