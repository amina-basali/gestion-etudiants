import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [students, setStudents] = useState([])

  const addStudent = (e) => {
    e.preventDefault()

    if (name.trim() === '') return

    setStudents([...students, {
      id: Date.now(),
      name: name
    }])

    setName('')
  }

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id))
  }

  return (
    <div className="container">
      <h1>Gestion des étudiants</h1>

      <form onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Nom de l'étudiant"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Ajouter</button>
      </form>

      <h2>Liste des étudiants</h2>

      {students.length === 0 ? (
        <p>Aucun étudiant pour le moment.</p>
      ) : (
        <ul>
          {students.map(student => (
            <li key={student.id}>
              {student.name}
              <button onClick={() => deleteStudent(student.id)}>
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App