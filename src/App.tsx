import React, { useMemo, useState } from 'react'
import { Participant } from './types'
import { RegistrationForm } from './components/RegistrationForm'
import { ParticipantsTable } from './components/ParticipantsTable'
import { WinnersBlock } from './components/WinnersBlock'

const App: React.FC = () => {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [winners, setWinners] = useState<Participant[]>([])

  const handleAddParticipant = (participantData: Omit<Participant, 'id'>) => {
    setParticipants(prev => [
      ...prev,
      {
        ...participantData,
        id: Date.now() + Math.floor(Math.random() * 1000)
      }
    ])
  }

  const handleAddWinner = () => {
    setWinners(prev => {
      // доступні учасники, які ще не є переможцями
      const available = participants.filter(
        p => !prev.some(w => w.id === p.id)
      )
      if (available.length === 0) {
        return prev
      }
      const randomIndex = Math.floor(Math.random() * available.length)
      const winner = available[randomIndex]
      return [...prev, winner]
    })
  }

  const handleRemoveWinner = (id: number) => {
    setWinners(prev => prev.filter(w => w.id !== id))
  }

  const isNewWinnerDisabled = useMemo(() => {
    if (participants.length === 0) {
      return true
    }
    if (winners.length >= 3) {
      return true
    }
    const available = participants.filter(
      p => !winners.some(w => w.id === p.id)
    )
    return available.length === 0
  }, [participants, winners])

  return (
    <div className="container app-container">
      <h1 className="text-center mb-4">Лотерея</h1>
      <div className="row g-4">
        <div className="col-md-4">
          <WinnersBlock
            winners={winners}
            onNewWinner={handleAddWinner}
            onRemoveWinner={handleRemoveWinner}
            isNewWinnerDisabled={isNewWinnerDisabled}
          />
        </div>
        <div className="col-md-4">
          <RegistrationForm onAddParticipant={handleAddParticipant} />
        </div>
        <div className="col-md-4">
          <ParticipantsTable participants={participants} />
        </div>
      </div>
    </div>
  )
}

export default App
