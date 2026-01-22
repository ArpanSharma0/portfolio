import React from 'react'
import MacWindow from './MacWindow'
import "./spotify.scss"

const Spotify = ({ windowName, setwindowsState }) => {
  return (
    <MacWindow windowName={windowName} setwindowsState={setwindowsState} width='28vw' height="55vh">
        <div className="spotify-window">
          <iframe data-testid="embed-iframe" style={{"border-radius":"12px"}} src="https://open.spotify.com/embed/playlist/37i9dQZF1DX1ct2TQrAvRf?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
    </MacWindow>
  )
}

export default Spotify
