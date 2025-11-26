import express from 'express'
import filmRouter from './routes/film.router.js'
import serieRouter from './routes/serie.router.js'
import cors from 'cors'

// creer le serveur express
const app = express()
app.use(express.json())
app.use(cors())

app.use('/films', filmRouter)
app.use('/series', serieRouter)

const PORT = 3000

// premier chemin /
app.get('/', (req, res) => {
    res.send("Hello world")
})

// au lancement
app.listen(PORT, () => {
    console.log("Lancement du serveur !")
})
