import { useState } from "react";

function FormCreateNote({ alCrear }) {

    const [form, setForm] = useState({
        title: '',
        content: ''
    })

    function handleSubmit(e) {
        e.preventDefault()
        alCrear(form)
        setForm({ title: '', content: '' }); // limpiar
    }

    function handleChange(e) {
        const { name, value } = e.target

        setForm({
            ...form,  // Copiamos lo que ya está, sino, vuelve a crear un nuevo objeto
            [name]: value // Encerramos en [] para que no cree una nueva propiedad, sino que el use el valor de la variable encerrada
        })
    }

    return (
        <div className="max-w-lg mx-auto mt-10">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                {/* Cabecera del Formulario */}
                <div className="bg-indigo-600 p-6">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <span>📝</span> Nueva Nota
                    </h2>
                    <p className="text-indigo-100 text-sm mt-1">Organiza tus ideas en un segundo.</p>
                </div>

                {/* Cuerpo del Formulario */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {/* Input de Título */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Título de la nota
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Ej: Compras del mercado"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            required
                        />
                    </div>

                    {/* Textarea de Contenido */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Contenido
                        </label>
                        <textarea
                            name="content"
                            value={form.content}
                            onChange={handleChange}
                            placeholder="Escribe aquí tus ideas..."
                            rows="4"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400 resize-none"
                            required
                        ></textarea>
                    </div>

                    {/* Botón de Envío */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <span>✨</span> Crear Nota
                    </button>
                </form>
            </div>
        </div>
    )
}

export default FormCreateNote