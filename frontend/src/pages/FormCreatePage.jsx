import { useState } from "react"
import FormCreateNote from "../components/FormCreate.jsx"
import NotaService from "../services/notaService.js"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { Link } from "react-router-dom"

function FormCreatePage() {

    const navigate = useNavigate()
    const CrearNota = async (data) => {

        const crear = await NotaService.saveNote(data)
        if (crear.success == true) {
            toast.success(crear.message)
            navigate('/')
        } else {
            toast.error(crear.message)
        }
    }
    return (
        <div>
            <Link
                to="/"
                className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors mb-6 group"
            >
                <span className="transform group-hover:-translate-x-1 transition-transform">
                    ←
                </span>
                <span className="font-medium">Volver a mis notas</span>
            </Link>
            <h1 className="font-bold text-2xl">Formulario de Notas</h1>
            <FormCreateNote alCrear={CrearNota} />

        </div>
    )
}

export default FormCreatePage