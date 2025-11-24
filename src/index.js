import express from 'express'
import filmRouter from './routes/film.router.js'

// creer le serveur express
const app = express()
app.use(express.json())
app.use('/films', filmRouter)

const PORT = 3000

// premier chemin /
app.get('/', (req, res) => {
    res.send("Hello world")
})

// au lancement
app.listen(PORT, () => {
    console.log("Lancement du serveur !")
})
