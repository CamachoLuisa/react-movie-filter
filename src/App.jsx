import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

function App() {
  const initialTasks = [
    { title: 'Inception', genre: 'Fantascienza' },
    { title: 'Il Padrino', genre: 'Thriller' },
    { title: 'Titanic', genre: 'Romantico' },
    { title: 'Batman', genre: 'Azione' },
    { title: 'Interstellar', genre: 'Fantascienza' },
    { title: 'Pulp Fiction', genre: 'Thriller' },
  ]

  const [tasks, setTasks] = useState(initialTasks)
  const [filteredTasks, setFilteredTasks] = useState(tasks)
  const [search, setSearch] = useState("")
  const [newTask, setNewTask] = useState("")

  useEffect(() => {
    console.log("useEffect attivato")

    setFilteredTasks(
      tasks.filter(
        task => {
          return task.title.toLowerCase().includes(search.toLowerCase())
        }
      )
    )
  },
    [tasks, search])


  return (
    <div className='container mt-5 w-50'>
      <h1>Film</h1>
      <div className='mb-3'>
        <input type="text"
          className='form-control'
          placeholder='cerca'
          value={search}
          onChange={e => setSearch(e.target.value)} />
      </div>

      <hr />

      <ul className='list-group'>
        {
          filteredTasks.map((task, i) => (
            <li key={i} className='list-group-item'>
              {task.title}
            </li>
          ))
        }
      </ul>

    </div>
  );
}

export default App
