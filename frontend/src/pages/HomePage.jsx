import { useEffect, useState } from "react"
import ListaNotas from "../components/ListaNotas.jsx"
import NotaService from '../services/notaService.js'
import NotaCard from '../components/CardNote.jsx'
import { Link } from "react-router-dom"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

function HomePage() {

    const [notas, setNotas] = useState([])

    const navigate = useNavigate()

    const eliminarNota = async (idNota) => {
        const eliminar = await NotaService.deleteNote(idNota)
        if (eliminar.success) {
            toast.success(eliminar.message)
            setNotas(notas.filter(nota => nota.id != idNota))
        }
    }

    const editarNota = async (data) => {
        const { idNota, ...datos } = data
        const editar = await NotaService.editeNote(idNota, datos)
        if (editar.success) {
            toast.success(editar.message)
            setNotas(notas.map(nota => {
                if (nota.id == idNota) {
                    return editar.newData
                }
                return nota
            }))
        }
    }

    useEffect(() => {
        NotaService.getAll()
            .then(respuesta => setNotas(respuesta))
    }, [])
    return (
        <div className="min-h-screen bg-slate-200 md:p-5 border-2 rounded-2xl w-full">

            <div className="w-full mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                    <div>
                        {/* Título: Tipografía pesada y color Slate-800 para buen contraste sin ser negro puro */}
                        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
                            Mis <span className="text-indigo-600">Notas</span>
                        </h1>
                    </div>

                    {/* Botón: Estilizado con bordes redondeados, sombra suave y efecto hover */}
                    <Link
                        to="/create-note"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-95"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Crear Nueva nota
                    </Link>
                </header>

                {/* Grid de notas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notas.length > 0 ? (
                        notas.map((nota) => (
                            <div key={nota.id} className="transform transition duration-300 hover:-translate-y-1">
                                <NotaCard
                                    nota={nota}
                                    onEliminar={eliminarNota}
                                    onEditar={editarNota}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                            <p className="text-slate-400 text-lg">Aún no tienes notas. ¡Crea la primera!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default HomePage