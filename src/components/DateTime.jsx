import React, { useEffect, useState } from 'react'
import "./dateTime.scss"
const DateTime = () => {
    const [dateTime, setDateTime] = useState('')

    useEffect(() => {
        const uptadeDateTime = () => {
            const now = new Date()
            const formattedDateTime = now.toLocaleString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
            }).toLowerCase().replace(/,/g, '')
            setDateTime(formattedDateTime)
        }
        uptadeDateTime()
        const intervalId = setInterval(uptadeDateTime, 1000)
        return () => clearInterval(intervalId)
    }, [])
            
  return (
    <div>
      <div>{dateTime.replace(',', '')}</div>
    </div>
  )
}

export default DateTime
