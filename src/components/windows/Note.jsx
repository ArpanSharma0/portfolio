import React, { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import SyntaxHighLighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import MacWindow from './MacWindow'
import "./note.scss"

const Note = ({ windowName, setwindowsState }) => {

    const [markdown, setMarkdown] = useState(null)

    useEffect(() => {
        fetch("/note.txt")
            .then(res => res.text())
            .then(text => setMarkdown(text))
    }, [])

    return (
        <MacWindow
            windowName={windowName}
            setwindowsState={setwindowsState}
            width="65vw"
            height="70vh"
        >
            <div className="note-window">
                {markdown ? <SyntaxHighLighter language='typescript' style={atelierDuneDark}>{markdown}</SyntaxHighLighter> : <p>Loading...</p>}
            </div>
        </MacWindow>
    )
}

export default Note
