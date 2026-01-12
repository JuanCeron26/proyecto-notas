import app from './app.js'

const PORT = process.env.PORT ?? 1234

app.listen(PORT, () => {
    console.log(`Escuchando en el puerto: http://localhost:${PORT}`);
})