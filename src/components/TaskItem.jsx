
const BADGE_CLASSES = {
  Haute: "text-bg-danger",
  Moyenne: "text-bg-warning",
  Basse: "text-bg-success",
};

export default function TaskItem({ tach, onToggleTask, onDeleteTask }) {
  const badgeClass = BADGE_CLASSES[tach.priorite] || "text-bg-secondary";

  return (
    <div className="d-flex justify-content-between align-items-center border rounded-3 px-3 py-2 bg-white">
      <div className="d-flex align-items-center gap-3">
        <input
          type="checkbox"
          className="form-check-input mt-0"
          checked={tach.termine}
          onChange={() => onToggleTask(tach.id)}
        />
        <span
          className={
            tach.termine ? "text-decoration-line-through text-muted" : ""
          }
        >
          {tach.titre}
        </span>
      </div>

      <div className="d-flex align-items-center gap-2">
        <span className={`badge rounded-pill px-3 py-2 ${badgeClass}`}>
          {tach.priorite}
        </span>
        <button
          type="button"
          className="btn btn-sm text-secondary"
          onClick={() => onDeleteTask(tach.id)}
          aria-label="Supprimer la tâche"
        >
          <i className="bi bi-trash fs-5"></i>
        </button>
      </div>
    </div>
  );
}