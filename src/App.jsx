
import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";

function App() {
  const [taches, setTaches] = useState([
    { id: 1, titre: "Faire du React", priorite: "Haute", termine: true },
    { id: 2, titre: "Faire du Math", priorite: "Basse", termine: false },
    { id: 3, titre: "Faire du js", priorite: "Moyenne", termine: false },
    { id: 4, titre: "Faire du sport", priorite: "Haute", termine: true },
  ]);

  const [filtre, setFiltre] = useState("toutes");

  const handleAddTask = (nouvelleTache) => {
    setTaches((prev) => [{ id: Date.now(), ...nouvelleTache }, ...prev]);
  };

  const handleToggleTask = (id) => {
    setTaches((prev) =>
      prev.map((t) => (t.id === id ? { ...t, termine: !t.termine } : t))
    );
  };

  const handleDeleteTask = (id) => {
    setTaches((prev) => prev.filter((t) => t.id !== id));
  };

  const tachesFiltrees = taches.filter((t) => {
    if (filtre === "actives") return !t.termine;
    if (filtre === "terminees") return t.termine;
    return true;
  });

  const tachesRestantes = taches.filter((t) => !t.termine).length;

  return (
    <div className="bg-light container card shadow-sm mt-4 p-3">
      <h1 className="text-center mb-4 mt-2">Gestionnaire de taches</h1>
      <TaskForm onAddTask={handleAddTask} />
      <TaskFilter
        filtre={filtre}
        onChangeFiltre={setFiltre}
        restantes={tachesRestantes}
      />
      <TaskList
        tasks={tachesFiltrees}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}

export default App;