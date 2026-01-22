import React from 'react'
import MacWindow from './MacWindow'
import "./resume.scss"

const Resume = ({ windowName, setwindowsState }) => {
  return (
    
      <MacWindow windowName={windowName} setwindowsState={setwindowsState} width="60vw" height="80vh">
        <div className="resume-window">
            <embed src="/resume.pdf" frameborder="0"></embed>
        </div>
      </MacWindow>
    
  )
}

export default Resume
