import express from "express"
import { getAllSeries, getOneSerie, addSerie, updateSerie } from "../controllers/serie.controller.js"

// une boite pour ranger les routes de nos series
const serieRouter = express.Router()

// voir tout les series (/series)
serieRouter.get('/', getAllSeries)

// voir une serie (/series/1)
serieRouter.get('/:id', getOneSerie)

// ajouter une serie (/series)
serieRouter.post('/', addSerie)

// modifier une serie (/series/:id)
serieRouter.patch('/:id', updateSerie)

export default serieRouter