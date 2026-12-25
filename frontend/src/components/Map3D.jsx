import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { LngLatBounds, Map, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl'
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
function Map3D({ streets, streetId, familyMode, highlight }) {
  const box = useRef(null)
  const [map, setMap] = useState(null)
  const navigate = useNavigate()

  // Makes the map once.
  useEffect(() => {
    const newMap = new Map({ container: box.current, style: MAP_STYLE, ...CITY_VIEW })
    newMap.addControl(new NavigationControl({ visualizePitch: true }))
    newMap.once('style.load', () => setMap(newMap)) // lines can only be added after this
    // On a phone the map credits start closed behind the (i) button, so they do not cover the map.
    newMap.once('load', () => {
      if (window.innerWidth > 640) return
      box.current.querySelector('.maplibregl-compact')?.classList.remove('maplibregl-compact-show')
    })
    return () => newMap.remove()
  }, [])

  // One dot for each street, and a sign above the open or highlighted ones.
  useEffect(() => {
    if (!map) return
    const open = streets.filter(({ id }) => id === streetId)
    const picked = open.length > 0 ? open : (highlight?.streets ?? [])

    const markers = streets.map(({ id, name, lat, lng, avgSafety, ratingCount, offenderCount }) => {
      const dot = document.createElement('button')
      dot.className = familyMode && offenderCount > 0 ? 'dot-3d demo' : 'dot-3d'
      dot.style.background = safetyBand(avgSafety, ratingCount).color
      dot.title = name
      dot.onclick = () => navigate(`/street/${encodeURIComponent(id)}`)
      return new Marker({ element: dot }).setLngLat([lng, lat]).addTo(map)
    })

    picked.forEach(({ name, lat, lng }) => {
      const sign = document.createElement('strong')
      sign.className = 'sign mini-sign'
      sign.textContent = name
      markers.push(
        new Marker({ element: sign, anchor: 'bottom', offset: [0, -16] })
          .setLngLat([lng, lat])
          .addTo(map),
      )
    })

    return () => markers.forEach((marker) => marker.remove())
  }, [map, streets, streetId, familyMode, highlight, navigate])

  // The walking routes: grey for the shortest, yellow for the better rated one.
  useEffect(() => {
    if (!map) return
    const lines = [
      ['shortest', highlight?.shortest, '#52657a', 13],
      ['better', highlight?.better, '#ffcd1f', 6],
    ].filter(([, points]) => points)

    lines.forEach(([id, points, color, width]) => {
      const coordinates = points.map(([lat, lng]) => [lng, lat])
      map.addSource(id, { type: 'geojson', data: { type: 'LineString', coordinates } })
      map.addLayer({ id, type: 'line', source: id, paint: { 'line-color': color, 'line-width': width } })
    })

    return () => lines.forEach(([id]) => {
      if (!map.style) return // the map itself is already gone
      map.removeLayer(id)
      map.removeSource(id)
    })
  }, [map, highlight])

  // Flies to the open street, to what a panel highlights, or back to the city. Then the camera turns slowly
  // around that place until someone touches the map.
  const openStreet = streets.find(({ id }) => id === streetId)
  const lat = openStreet?.lat
  const lng = openStreet?.lng

  useEffect(() => {
    if (!map) return
    if (lat && lng) {
      map.flyTo({ ...CITY_VIEW, center: [lng, lat], zoom: 17 })
    } else if (highlight?.streets.length > 0) {
      const bounds = new LngLatBounds()
      highlight.streets.forEach((street) => bounds.extend([street.lng, street.lat]))
      map.fitBounds(bounds, { padding: 110, maxZoom: 16, pitch: 50 })
    } else {
      map.flyTo(CITY_VIEW)
    }
    map.once('moveend', () => map.rotateTo(130, { duration: 90000, easing: (part) => part }))
  }, [map, lat, lng, highlight])

  return <div ref={box} className="map-3d" />
}

export default Map3D
