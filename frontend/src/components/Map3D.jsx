import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { Map, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { safetyBand } from './mapColors.js'
import './Map3D.css'

setWorkerUrl(workerUrl)

// Free map with 3D buildings, no key needed: https://openfreemap.org
const MAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty'
const CITY_VIEW = { center: [18.4215, 43.8585], zoom: 14.7, pitch: 60, bearing: -20 }

// Tilted map with 3D buildings. Shows the same streets as MapView.
// Careful: MapLibre wants [lng, lat], Leaflet wants [lat, lng].
function Map3D({ streets, streetId, familyMode }) {
  const box = useRef(null)
  const [map, setMap] = useState(null)
  const navigate = useNavigate()

  // Makes the map once.
  useEffect(() => {
    const newMap = new Map({ container: box.current, style: MAP_STYLE, ...CITY_VIEW })
    newMap.addControl(new NavigationControl({ visualizePitch: true }))
    setMap(newMap)
    return () => newMap.remove()
  }, [])

  // One dot for each street, and a sign above the open street.
  useEffect(() => {
    if (!map) return

    const markers = streets.map(({ id, name, lat, lng, avgSafety, ratingCount, offenderCount }) => {
      const dot = document.createElement('button')
      dot.className = familyMode && offenderCount > 0 ? 'dot-3d demo' : 'dot-3d'
      dot.style.background = safetyBand(avgSafety, ratingCount).color
      dot.title = name
      dot.onclick = () => navigate(`/street/${encodeURIComponent(id)}`)
      return new Marker({ element: dot }).setLngLat([lng, lat]).addTo(map)
    })

    const open = streets.find(({ id }) => id === streetId)
    if (open) {
      const sign = document.createElement('strong')
      sign.className = 'sign mini-sign'
      sign.textContent = open.name
      markers.push(
        new Marker({ element: sign, anchor: 'bottom', offset: [0, -16] })
          .setLngLat([open.lng, open.lat])
          .addTo(map),
      )
    }

    return () => markers.forEach((marker) => marker.remove())
  }, [map, streets, streetId, familyMode, navigate])

  // Flies to the open street, or back to the city. Then the camera turns slowly
  // around that place until someone touches the map.
  const openStreet = streets.find(({ id }) => id === streetId)
  const lat = openStreet?.lat
  const lng = openStreet?.lng

  useEffect(() => {
    if (!map) return
    map.flyTo(lat && lng ? { ...CITY_VIEW, center: [lng, lat], zoom: 17 } : CITY_VIEW)
    map.once('moveend', () => map.rotateTo(130, { duration: 90000, easing: (part) => part }))
  }, [map, lat, lng])

  return <div ref={box} className="map-3d" />
}

export default Map3D
