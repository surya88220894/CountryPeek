import { useNavigate } from "react-router-dom"

function CountryCard({ country }) {
  const navigate = useNavigate()

  function handleClick() {
    navigate(`/country/${country.alpha3Code}`)
  }

  return (
    <div className="card" onClick={handleClick}>

      {/* Flag */}
      <img
        src={country.flag}
        alt={country.name}
        className="card__flag"
      />

      {/* Country Name */}
      <h3 className="card__title">
        {country.name}
      </h3>

      {/* Region */}
      <p>
        <strong>Region:</strong> {country.region}
      </p>

      {/* Population */}
      <p>
        <strong>Population:</strong>{" "}
        {country.population.toLocaleString()}
      </p>

    </div>
  )
}

export default CountryCard