import express from "express"
import { getAllMovies, getOneMovie, addMovie, updateMovie } from "../controllers/film.controller.js"

// une boite pour ranger les routes de nos films
const filmRouter = express.Router()

// voir tout les films (/films)
filmRouter.get('/', getAllMovies)

// voir un film (/films/1)
filmRouter.get('/:id', getOneMovie)

// ajouter un film (/films)
filmRouter.post('/', addMovie)

// modifier un film (/films/:id)
filmRouter.patch('/:id', updateMovie)

export default filmRouter