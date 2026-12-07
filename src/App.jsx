import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskFilter from './components/TaskFilter'
import TaskList from './components/TaskList'
 // pour chaque tache si on coche veut dire qu'on a terminé
function App() {
const [taches, setTaches] = useState([
  {id: 1, titre: "Faire du React", priorite:"Haute", termine:true},
  {id: 2, titre: "Faire du Math", priorite:"Basse", termine:false},
  {id: 3, titre: "Faire du js", priorite:"Moyenne", termine:false},
  {id: 4, titre: "Faire du sport", priorite:"Haute", termine: true}
])
  return (
    <div className="bg-light container card shadow-sm">
      <h1 className='text-center mb-4 mt-2'>Gestionnaire de taches</h1>
      <TaskForm />
      <TaskFilter />
      <TaskList tasks={taches}/>
    </div>
  )
}

export default App
