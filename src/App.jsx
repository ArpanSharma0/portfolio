import { useState } from 'react'
import "./app.scss"
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/windows/Github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Cli from './components/windows/Cli'

function App() {
  const [windowsState, setwindowsState] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
  })

  return (
    <main>
      <Nav />
      <Dock windowsState={windowsState} setwindowsState={setwindowsState} />

      {windowsState.github && <Github windowName="Github" setwindowsState={setwindowsState} />}
      {windowsState.note && <Note windowName="Note" setwindowsState={setwindowsState} />}
      {windowsState.resume && <Resume windowName="Resume" setwindowsState={setwindowsState} />}
      {windowsState.spotify && <Spotify windowName="Spotify" setwindowsState={setwindowsState} />}
      {windowsState.cli && <Cli windowName="Cli" setwindowsState={setwindowsState} />}
    </main>
  )
}

export default App
