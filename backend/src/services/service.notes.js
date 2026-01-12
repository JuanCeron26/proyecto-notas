import prisma from "../config/prisma.js"

export const createNote = async (noteData) => {
    return await prisma.notas.create({
        data: noteData
    })
}

export const selectNote = async () => {
    return await prisma.notas.findMany()
}

export const deleteNote = async (idNota) => {
    return await prisma.notas.delete({
        where: { id: idNota}
    })
}

export const editNote = async (noteData, idNota) => {

    const oldData = await prisma.notas.findUnique({
        where: { id: idNota }
    });

    if (!oldData) {
        return new Error('No existen los datos viejos');
    }
    const newData = await prisma.notas.update({
        where: { id: idNota},
        data: noteData
    })

    return {oldData, newData}
}

