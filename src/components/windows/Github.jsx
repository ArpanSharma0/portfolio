import React from 'react'
import githubData from "../../assets/github.json"
import MacWindow from './MacWindow'
import "./github.scss"

const GitCard = ({ data = { id:1, image:"", title:"", description:"", tags:[], repoLink:"", demoLink:"" } }) => {
  return <div className="card">
    <img src={data.image} alt="" />
    <h1>{data.title}</h1>
    <p className='description'>{data.description}</p>

    <div className="tags">
      {
        data.tags.map(tag => <p className='tag'>{tag} </p>)
      }
    </div>
    <div className="urls">
      <a href={data.repoLink}>Repository</a>
      {data.demoLink && <a href={data.demoLink}>Demo</a>}
    </div>
  </div>
}

const Github = ({ windowName, setwindowsState }) => {
  return (
    <MacWindow windowName={windowName}  setwindowsState={setwindowsState} width="70vw" height="75vh" >
      <div className="cards">
        {githubData.map(project => {
          return <GitCard data={project} />
        })}
      </div>
    </MacWindow>
  )
}

export default Github
