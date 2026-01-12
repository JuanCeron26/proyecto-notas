import { useEffect, useState } from "react"
import toast from "react-hot-toast"

function CardNote({ nota, onEliminar, onEditar }) {

    const [isEditing, setEditing] = useState(false)
    const [tempNota, setTempNota] = useState({
        idNota: nota.id,
        title: nota.title,
        content: nota.content
    })

    function setNota(e) {
        const { name, value } = e.target
        setTempNota({ ...tempNota, [name]: value })
    }

    function cancelarEdicion() {
        console.log(tempNota);
        setTempNota({
            title: nota.title,
            content: nota.content
        })

        setEditing(!isEditing)
    }

    useEffect(() => {
        setTempNota({
            idNota: nota.id,
            title: nota.title,
            content: nota.content
        });

        setEditing(false)
    }, [nota]);

    function confirmarEliminar() {
        toast((t) => (
            <span className="flex flex-col gap-3">
                <p className="text-slate-800 font-medium">
                    ¿Estás seguro de eliminar <b>"{nota.title}"</b>?
                </p>
                <div className="flex justify-center gap-2">
                    <button
                        onClick={() => {
                            onEliminar(nota.id); // Llama a la función original
                            toast.dismiss(t.id); // Cierra el toast
                        }}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
                    >
                        Eliminar
                    </button>
                    <button
                        onClick={() => toast.dismiss(t.id)}
                        className="bg-slate-200 text-slate-700 px-3 py-1 rounded-lg text-sm font-semibold hover:bg-slate-300 transition-colors"
                    >
                        Cancelar
                    </button>
                </div>
            </span>
        ), {
            duration: 4000,
            position: 'top-center',
            style: {
                background: '#fff',
                color: '#333',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0'
            },
        });
    }

    return (
        <div key={nota.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <input
                disabled={!isEditing}
                name="title"
                value={tempNota.title}
                onChange={setNota}
                className={`w-full font-bold text-xl mb-2 bg-transparent outline-none transition-all ${isEditing ? 'border-b border-indigo-300 text-indigo-900' : 'text-gray-800'}`}
            />
            <textarea
                name="content"
                disabled={!isEditing}
                value={tempNota.content}
                onChange={setNota}
                rows={isEditing ? 4 : 2}
                className={`w-full bg-transparent font-medium outline-none resize-none transition-all ${isEditing ? 'text-indigo-800' : 'text-gray-600'}`}
            />

            <div className="flex justify-end gap-3">

                {isEditing ? (
                    <>
                        <button
                            onClick={() => onEditar(tempNota)}
                            className="flex cursor-pointer items-center gap-1 text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-md transition-colors"
                        >
                            Guardar
                        </button>
                        <button
                            onClick={() => cancelarEdicion()}
                            className="flex cursor-pointer items-center gap-1 text-red-600 hover:bg-red-50 px-3 py-1 rounded-md transition-colors"
                        >
                            Cancelar
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => setEditing(!isEditing)}
                            className="flex cursor-pointer items-center gap-1 text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-md transition-colors"
                        >
                            Editar
                        </button>
                        <button
                            onClick={() => confirmarEliminar()}
                            className="flex cursor-pointer items-center gap-1 text-red-600 hover:bg-red-50 px-3 py-1 rounded-md transition-colors"
                        >
                            Eliminar
                        </button>
                    </>
                )}


            </div>
        </div>
    )

}

export default CardNote