import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";
import "../styles/App.css";

function Home() {
  const [search, setSearch] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCountries() {
      if (!search) {
        setCountries([]);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://restcountries.com/v3.1/name/${search}`
        );

        if (!response.ok) {
          throw new Error("Country not found");
        }

        const data = await response.json();

        setCountries(data);
      } catch (err) {
        setError(err.message);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
  }, [search]);

  return (
    <div className="app">
      <h1 className="app-title">CountryPeek</h1>

      <input
        type="text"
        placeholder="Search for a country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {loading && (
        <p className="page-status">Loading countries...</p>
      )}

      {error && (
        <p className="page-status page-status--error">
          {error}
        </p>
      )}

      <div className="countries-grid">
        {countries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;