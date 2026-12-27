// Renders the real MapView with a fake react-leaflet that only remembers what it gets.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { createServer } from 'vite'
import { streets } from '../src/data/streets.js'
import { findPlace, readArea } from '../src/utils/places.js'

const FAKE_LEAFLET = `
  export const seen = { circles: [], mapClick: null }
  const Box = ({ children }) => children ?? null
  export const MapContainer = Box, Pane = Box, CircleMarker = Box
  export const Polyline = () => null, Popup = () => null, TileLayer = () => null, Tooltip = () => null
  export const Circle = (props) => { seen.circles.push(props); return null }
  export const useMap = () => ({})
  export const useMapEvents = ({ click }) => { seen.mapClick = click }
`

let vite
before(async () => {
  vite = await createServer({
    appType: 'custom',
    logLevel: 'error',
    cacheDir: 'node_modules/.vite-test', // a running dev server keeps its own cache
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    ssr: { noExternal: ['react-leaflet'] },
    plugins: [{
      name: 'fake-leaflet',
      enforce: 'pre',
      resolveId: (id) => (id === 'react-leaflet' ? '\0fake-leaflet' : null),
      load: (id) => (id === '\0fake-leaflet' ? FAKE_LEAFLET : null),
    }],
  })
})
after(() => vite.close())

test('a click on an area circle follows the same street-first rule as the map', async () => {
  const { default: MapView } = await vite.ssrLoadModule('/src/components/MapView.jsx')
  const { seen } = await vite.ssrLoadModule('react-leaflet')
  const areas = [{ ...readArea('area_43.861_18.426'), reportCount: 1 }]
  renderToString(createElement(MemoryRouter, null, createElement(MapView, { streets, areas })))

  // The circle must leave the click to the map, where ReportSpot asks findPlace.
  assert.equal(seen.circles.length, 1)
  const [circle] = seen.circles
  assert.equal(circle.eventHandlers?.click, undefined)
  assert.notEqual(circle.bubblingMouseEvents, false)
  assert.equal(typeof seen.mapClick, 'function')

  // This point is inside the area and inside the circle of Ferhadija.
  assert.equal(findPlace({ lat: 43.8601, lng: 18.426 }, streets, areas).id, 'ferhadija')
  assert.equal(findPlace({ lat: 43.8615, lng: 18.4262 }, streets, areas).id, 'area_43.861_18.426')
})
