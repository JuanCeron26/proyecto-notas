import 'dotenv/config'
import express from 'express'
import routerNotas from './routes/routes.note.js'
import cors from 'cors'

const app = express()

const corsOptions = {
    origin: 'http://localhost:5173', // Solo permite tu frontend de React
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], // Métodos permitidos
    allowedHeaders: ['Content-Type', 'Authorization'], // Headers que permites
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions))
app.use(express.json());
// Para todas las requests que empiecen por /api pasarán por el router
app.use('/notes', routerNotas)

// ================================================

app.get('/', (req, res) => {
    res.send('<h1>Inicio</h1>')
})

// Si llega aquí, es porque no se solicitó nada de lo arriba, entonces hay 404
app.use((req, res) => {
    res.status(404)
    res.send('<h1>404 NOT FOUND</h1>')
})

// ======================================

export default app
