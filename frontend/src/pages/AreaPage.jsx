import { Link, useOutletContext, useParams } from 'react-router'
import EmergencyNumbers from '../components/EmergencyNumbers.jsx'
import ReportForm from '../components/ReportForm.jsx'
import ReportList from '../components/ReportList.jsx'
import StreetSheet from '../components/StreetSheet.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { areaName, readArea } from '../utils/places.js'

// Panel for a place on the map that is not one of our streets. Owner: Serkan.
// It has reports, but no ratings and no offender records.
function AreaPage() {
  const { areaId } = useParams()
  const { user, loading: userLoading } = useAuth()
  const { streets, areas } = useOutletContext()
  const area = readArea(areaId)

  if (!area) {
    return <StreetSheet><h2>Area not found</h2></StreetSheet>
  }

  const count = areas.find(({ id }) => id === areaId)?.reportCount ?? 0

  return (
    <StreetSheet>
      <div className="street-city">
        <div className="sign street-sign">
          <p>Outside our streets</p>
          <h2>{areaName(area, streets)}</h2>
        </div>
      </div>
      <p>
        {count === 0 ? 'No reports here yet.' : `${count} ${count === 1 ? 'report' : 'reports'} in this area.`}
      </p>
      <div className="street-more" key={areaId}>
        <p>This area is not one of our streets, so it has reports but no ratings.</p>
        {user && <ReportForm streetId={areaId} user={user} />}
        {!user && !userLoading && (
          <p>
            <Link to="/login" state={{ from: `/area/${areaId}` }}>Log in</Link> to write a report here.
          </p>
        )}
        <ReportList streetId={areaId} />
        <EmergencyNumbers />
      </div>
    </StreetSheet>
  )
}

export default AreaPage
