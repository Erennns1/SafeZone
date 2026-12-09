import MapView from './components/MapView.jsx'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>SafeZone</h1>
        <p>Find safe streets in Sarajevo, rated by local residents</p>
      </header>
      <main className="content">
        <MapView />
      </main>
    </div>
  )
}

export default App
