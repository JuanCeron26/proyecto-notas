import { Router } from "express";

// Controladores
import * as NotasController from '../controllers/notes.controller.js'

// Middlewares y Schemas
import { SchemaCreateNote } from "../schemas/note.scheme.js";
import { validateNote } from "../middlewares/validate.note.js";

const router = Router()

// router.get('/', NotasController.getNotes())

router.post('/create', validateNote(SchemaCreateNote), NotasController.createNote)
router.get('/myNotes', NotasController.getNotes)
router.put('/edit/:id', validateNote(SchemaCreateNote.partial()), NotasController.editNote)
router.delete('/delete/:id', NotasController.deleteNote)

export default router