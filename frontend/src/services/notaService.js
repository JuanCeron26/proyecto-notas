const API_URL = 'http://localhost:3000/notes'

const NotaService = {
    getAll: async () => {
        try {
            const solicito = await fetch(`${API_URL}/myNotes`)
            const respuesta = await solicito.json()
            return respuesta.data
        } catch (error) {
            console.error("Error en noteService.getAll:", error);
            throw error;
        }
    },

    saveNote: async (data) => {
        try {
            const solicito = await fetch(`${API_URL}/create`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            })

            const respuesta = await solicito.json()
            return respuesta;
        } catch (error) {
            console.log("Error en noteServce.saveNote");
            throw error
        }
    },

    deleteNote: async (id) => {
        try {
            const solicito = await fetch(`${API_URL}/delete/${id}`, {
                method: 'DELETE'
            })
            const respuesta = await solicito.json()
            return respuesta
        } catch (error) {
            console.log('Error a hora de eliminar la nota: ', error);
        }
    },

    editeNote: async (id, data) => {
        const solicito = await fetch(`${API_URL}/edit/${id}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })

        return await solicito.json()
    }
}

export default NotaService