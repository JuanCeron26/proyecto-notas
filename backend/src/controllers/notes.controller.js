import { success } from 'zod'
import * as Notas from '../services/service.notes.js'

export const createNote = async (req, res) => {
    try {
        const newNote = await Notas.createNote(req.body)

        res.status(201).json({
            success: true,
            message: "Se creó la nota con exito",
            data: newNote
        })
    } catch (error) {
        res.status(501).json({
            success: false,
            message: "Hubo un error",
            details: error.message
        })
    }
}

export const deleteNote = async (req, res) => {
    try {
        const { id } = req.params
        const deletedNote = await Notas.deleteNote(Number(id))

        res.status(201).json({
            success: true,
            message: "Se eliminó la nota con exito",
            data: deletedNote
        })
    } catch (error) {
        res.status(501).json({
            success: false,
            message: "Hubo un error",
            details: error.message
        })
    }
}

export const getNotes = async (req, res) => {
    try {
        const notas = await Notas.selectNote()
        res.status(201).json({
            data: notas
        })

    } catch (error) {
        res.status(501).json({
            message: "Hubo un error de servidor",
            error: error.message
        })
    }
}

export const editNote = async (req, res) => {
    try {
        const { id } = req.params
        const updateData = req.body

        if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ message: "Debes enviar al menos un campo para actualizar" });
    }
        const editedNota = await Notas.editNote(updateData, Number(id))
        res.status(201).json({
            success: true,
            message: "Se editó la nota con exito",
            oldData: editedNota.oldData,
            newData: editedNota.newData
        })
    } catch (error) {
        res.status(501).json({
            success: false,
            message: "Hubo un error a la hora de editar",
            error: error.message
        })
    }
}