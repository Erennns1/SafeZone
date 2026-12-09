import { MapContainer, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

// Center of Sarajevo
const SARAJEVO_CENTER = [43.8563, 18.4131]
const DEFAULT_ZOOM = 13

function MapView() {
  return (
    <MapContainer center={SARAJEVO_CENTER} zoom={DEFAULT_ZOOM} className="map">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
    </MapContainer>
  )
}

export default MapView
