import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'
import CountryCard from '../components/CountryCard'

function Home() {
  return (
    <div>
      <h2>Home Page</h2>

      <SearchBar />
      <FilterBar />

      <div className="countries-grid">
        <CountryCard />
        <CountryCard />
        <CountryCard />
      </div>
    </div>
  )
}

export default Home