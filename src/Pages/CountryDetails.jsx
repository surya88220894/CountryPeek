import { useParams } from 'react-router-dom'

function CountryDetails() {
  const { cca3 } = useParams()

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Country Details</h1>
      <p>Country code: {cca3}</p>
    </div>
  )
}

export default CountryDetails