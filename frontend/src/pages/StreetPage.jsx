import { useParams } from 'react-router'

// Street detail page. Owner: Yavuz (Dec 18).
// Serkan adds the rating and report forms here on Dec 19.
function StreetPage() {
  const { streetId } = useParams()

  return (
    <div className="page">
      <h2>Street: {streetId}</h2>
      <p>Coming soon.</p>
    </div>
  )
}

export default StreetPage
