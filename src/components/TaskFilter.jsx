export default function TaskFilter ({filtre, onChangeFiltre, restantes}){
    const options = [
    { key: "toutes", label: "Toutes" },
    { key: "actives", label: "Actives" },
    { key: "terminees", label: "Terminées" },
  ];
    return (
        <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-2 ">
                {
                    options.map((opt) => (
                        <button key={opt.key} type="button" onClick={()=> onChangeFiltre(opt.key)}
                        className={`btn rounded-pill px-3 ${filtre === opt.key ? "btn-primary" : "btn-light"}`}>{opt.label}</button>
                    ))
                }
            </div>
            {restantes} {restantes <= 1 ? "tâche restante" : "tâches restantes"}
        </div>
        )
}