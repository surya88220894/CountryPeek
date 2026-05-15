import { useEffect, useState } from "react"
import axios from "axios"

import CountryCard from "../components/CountryCard"
import SearchBar from "../components/SearchBar"
import FilterBar from "../components/FilterBar"

function Home() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Part 4 states
  const [region, setRegion] = useState("All")
  const [sortBy, setSortBy] = useState("")

  // Fetch countries
 useEffect(() => {
  async function fetchCountries() {
    try {
      setLoading(true)

      const res = await fetch("https://restcountries.com/v2/all")

      const data = await res.json()

      setCountries(data)
      setError("")
    } catch (err) {
      console.log(err)
      setError("Failed to fetch countries")
    } finally {
      setLoading(false)
    }
  }

  fetchCountries()
}, [])

  // ✅ Derived state (NO mutation, safe rendering)
  const displayed = [...(countries || [])]
    .filter((country) => {
      const matchesSearch = country?.name?.common
        ?.toLowerCase()
        .includes(search.toLowerCase())

      const matchesRegion =
        region === "All" || country?.region === region

      return matchesSearch && matchesRegion
    })
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(b.name.common)
      }

      if (sortBy === "population") {
        return b.population - a.population
      }

      return 0
    })

  return (
    <div className="home">

      {/* Search */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* Filter + Sort */}
      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Loading */}
      {loading && <p>Loading countries...</p>}

      {/* Error */}
      {error && <p>{error}</p>}

      {/* Empty state */}
      {!loading && !error && displayed.length === 0 && (
        <p>No countries found</p>
      )}

      {/* Cards */}
      <div className="cards-grid">
        {displayed.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>

    </div>
  )
}

export default Home