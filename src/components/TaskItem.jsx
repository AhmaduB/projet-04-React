export default function TaskItem ({tach}){
    return(
        <div className="d-flex justify-content-center border-rounded-4 p-1 bg-white">
            <div className="d-flex gap-3">
                <input type="checkbox" />
                <p>{tach.titre}</p>
            </div>
            <div className="d-flex ">
                <span className="badge rounded-pill px-2 py-2">{tach.priorite}</span>
                <button className="btn btn-sm "><i className="bi bi-trash fs-5"></i></button>
            </div>
        </div>
    )
}