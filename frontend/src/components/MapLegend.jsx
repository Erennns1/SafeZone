import { demoRing, safetyBands, unrated } from './mapColors.js'
import './MapLegend.css'

function MapLegend({ familyMode, onFamilyModeChange }) {
  return (
    <aside className="map-legend" aria-label="Map legend">
      <div className="map-key">
        <strong>Safety rating</strong>
        {[...safetyBands, unrated].map(({ label, color }) => (
          <span key={label}>
            <i aria-hidden="true" style={{ backgroundColor: color }} />
            {label}
          </span>
        ))}
        <span>
          <i aria-hidden="true" className="area-key" />
          Area with reports
        </span>
      </div>
      <label className="family-mode">
        <input type="checkbox" checked={familyMode}
          onChange={(event) => onFamilyModeChange(event.target.checked)} />
        <strong>Family mode</strong>
        <i aria-hidden="true" style={{ border: `2px solid ${demoRing}` }} />
        Fictional offender records
      </label>
    </aside>
  )
}

export default MapLegend
