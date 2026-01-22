import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import "./cli.scss"

const Cli = ({ windowName, setwindowsState }) => {
    const commands = {
        echo: {
            description: 'Echo a passed string.',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
        },
        about: {
            description: 'Learn about me.',
            usage: 'about',
            fn: () => `Hi! I'm Arpan Nayak, a passionate full-stack developer with expertise in React, Node.js, and modern web technologies.`
        },
        projects: {
            description: 'View my projects.',
            usage: 'projects',
            fn: () => `📁 Projects:\n1. Mac OS Portfolio - A macOS-inspired portfolio website\n2. Todo App - A full-stack MERN application\n3. Chat Application - Real-time messaging with WebSockets\n4. E-commerce Platform - Complete shopping solution`
        },
        skills: {
            description: 'Display my technical skills.',
            usage: 'skills',
            fn: () => `🛠️ Skills:\nFrontend: React, JavaScript, HTML5, CSS3, SCSS\nBackend: Node.js, Express, MongoDB\nTools: Git, VS Code, Docker, Webpack, Vite\nOther: REST APIs, JWT Authentication, Responsive Design`
        },
        contact: {
            description: 'Get my contact information.',
            usage: 'contact',
            fn: () => `📧 Contact Me:\nEmail: arpan@example.com\nGitHub: github.com/arpannayak\nLinkedIn: linkedin.com/in/arpannayak\nPortfolio: arpannayak.dev`
        },
        experience: {
            description: 'View my work experience.',
            usage: 'experience',
            fn: () => `💼 Experience:\n2023-Present: Senior Frontend Developer @ TechCorp\n2022-2023: Full Stack Developer @ StartupXYZ\n2021-2022: Junior Developer @ WebAgency`
        },
        date: {
            description: 'Display current date and time.',
            usage: 'date',
            fn: () => new Date().toString()
        },
    };

    const welcomeMsg = `
╔══════════════════════════════════════════════════════════╗
║                 Welcome to Arpan's CLI                   ║
╚══════════════════════════════════════════════════════════╝

Available Commands:
  • about       - Learn about me
  • projects    - View my projects
  • skills      - Display my technical skills
  • experience  - View my work experience
  • contact     - Get my contact information
  • date        - Display current date and time
  • echo        - Echo a passed string
  • clear       - Clear the terminal
  • help        - Show this help message

Type any command to get started!
    `;

    return (
        <MacWindow
            windowName={windowName}
            setwindowsState={setwindowsState}
            width="50vw"
            height="60vh"
        >
            <div className="cli-window">
                <Terminal
                    commands={commands}
                    welcomeMessage={welcomeMsg}
                    promptLabel={'arpannayak:~$'}
                    promptLabelStyle={{color: '#00ff00'}}
                />
            </div>
        </MacWindow>
    )
}

export default Cli
