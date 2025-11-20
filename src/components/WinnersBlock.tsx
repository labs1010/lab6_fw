import React from 'react'
import { Participant } from '../types'

interface WinnersBlockProps {
  winners: Participant[]
  onNewWinner: () => void
  onRemoveWinner: (id: number) => void
  isNewWinnerDisabled: boolean
}

export const WinnersBlock: React.FC<WinnersBlockProps> = ({
  winners,
  onNewWinner,
  onRemoveWinner,
  isNewWinnerDisabled
}) => {
  return (
    <div>
      <h2 className="mb-3">Переможці</h2>
      <button
        type="button"
        className="btn btn-success mb-3 w-100"
        onClick={onNewWinner}
        disabled={isNewWinnerDisabled}
      >
        New winner
      </button>
      {winners.length === 0 ? (
        <p className="text-muted">Ще немає переможців.</p>
      ) : (
        <ul className="list-group">
          {winners.map((winner, index) => (
            <li
              key={winner.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{index + 1}.</strong> {winner.fullName}
                <div className="small text-muted">
                  {winner.email} | {winner.phone}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => onRemoveWinner(winner.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
