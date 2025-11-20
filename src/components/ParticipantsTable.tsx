import React from 'react'
import { Participant } from '../types'

interface ParticipantsTableProps {
  participants: Participant[]
}

export const ParticipantsTable: React.FC<ParticipantsTableProps> = ({
  participants
}) => {
  return (
    <div>
      <h2 className="mb-3">Список учасників</h2>
      {participants.length === 0 ? (
        <p className="text-muted">Список учасників порожній.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-sm">
            <thead>
              <tr>
                <th>#</th>
                <th>ПІБ</th>
                <th>Email</th>
                <th>Телефон</th>
                <th>Дата народження</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((p, index) => (
                <tr key={p.id}>
                  <td>{index + 1}</td>
                  <td>{p.fullName}</td>
                  <td>{p.email}</td>
                  <td>{p.phone}</td>
                  <td>{p.birthDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
