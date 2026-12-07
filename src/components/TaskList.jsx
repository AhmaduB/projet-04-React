
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-muted py-3 mb-0">
        Aucune tâche dans cette vue.
      </p>
    );
  }

  return (
    <div className="d-flex flex-column gap-2 pb-3">
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          tach={t}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}