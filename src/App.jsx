import PlayersList from './PlayersList.jsx'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <header className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">THE BEAUTIFUL GAME</p>
          <h1>Legends of the pitch<span>.</span></h1>
          <p className="hero-description">
            A dream lineup of football's biggest names, ready for kickoff.
          </p>
        </div>
        <div className="season-mark" aria-label="Football collection, 2026">
          <span>PLAYER</span>
          <strong>26</strong>
          <span>COLLECTION</span>
        </div>
      </header>

      <section className="roster-section container" aria-labelledby="roster-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ULTIMATE TEAM</p>
            <h2 id="roster-heading">Starting lineup</h2>
          </div>
          <span className="roster-count">04 PLAYERS</span>
        </div>
        <PlayersList />
      </section>

      <footer className="container page-footer">
        <span>BUILT FOR THE LOVE OF FOOTBALL</span>
        <span>EST. 2026</span>
      </footer>
    </main>
  )
}

export default App
