function Player({
  name = 'Unknown Player',
  team = 'No team',
  nationality = 'Unknown',
  jerseyNumber = 0,
  age = '—',
  image = 'https://placehold.co/600x800?text=Player',
}) {
  return (
    <article
      className="card player-card h-100 border-0 shadow-sm"
      style={{ borderRadius: '0.8rem', backgroundColor: '#fffefa' }}
    >
      <img
        className="card-img-top player-card-image"
        src={image}
        alt={`${name} portrait`}
        loading="lazy"
      />
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between gap-2">
          <div>
            <h3 className="player-name">{name}</h3>
            <p className="player-team">{team}</p>
          </div>
          <span className="player-number" aria-label={`Jersey number ${jerseyNumber}`}>
            {jerseyNumber}
          </span>
        </div>
        <div className="player-details">
          <div>
            <span className="player-detail-label">Nation</span>
            <span className="player-detail-value">{nationality}</span>
          </div>
          <div>
            <span className="player-detail-label">Age</span>
            <span className="player-detail-value">{age}</span>
          </div>
          <div>
            <span className="player-detail-label">Squad no.</span>
            <span className="player-detail-value">{jerseyNumber}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default Player
