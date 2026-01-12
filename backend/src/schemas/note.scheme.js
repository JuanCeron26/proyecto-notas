import { z } from 'zod'

export const SchemaCreateNote = z.object({
    title: z.string().nonempty("El titulo es obligatorio").trim().min(1, 'El titulo no puede estar vacío').max(50),
    content: z.string().min(1, 'El contenido no puede estar vacío').max(200)
})



