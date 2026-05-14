import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'

import Home from './Pages/Home'
import CountryPage from './Pages/CountryPage'
import Favourites from './Pages/Favourite'
import NotFound from './Pages/NotFound'

import './Styles/App.css'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country/:code" element={<CountryPage />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App