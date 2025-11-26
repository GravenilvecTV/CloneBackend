import db from "../utils/prisma.js"

export const getAllSeries = async (req, res) => {
    const series = await db.serie.findMany({
        include: { episodes: true }
    }) // tout recup
    res.json(series)
}

export const getOneSerie = async (req, res) => {
    // recuperer l'id dans les parametres
    const id = parseInt(req.params.id)      
    // on va recuperer dans la liste une serie avec son id
    const serie = await db.serie.findUnique({ 
        where: { id: id },
        include: { episodes: true }
    })
    if (!serie) {
        return res.status(404).json({ error: "Série non trouvée !" })
    }

    // serie bien trouvée !
    res.json(serie)
}

export const addSerie = async (req, res) => {
    // recuperer le contenu du body
    const { title, category, seasons } = req.body
    if (!title || !category || !seasons) {
        return res.status(400).send({ error: "Vous n'avez pas fournit tous les champs requis" })
    }
    // ajouter à la liste
    await db.serie.create({
        data: { title, category, seasons }
    })
    res.status(201).json({ message: "Série ajoutée avec succès" })
}

export const updateSerie = async (req, res) => {
    const id = parseInt(req.params.id) 

    // on va recuperer dans la liste une serie avec son id
    const serie = await db.serie.findUnique({
        where: { id }
    })

    if (!serie) {
        return res.status(404).json({ error: "Série non trouvée !" })
    }
    // recuperer le contenu du body
    const { title, category, seasons } = req.body
    // modifier les infos de la serie
    await db.serie.update({
        where: { id },
        data: { title, category, seasons }
    })
    res.json({ message: "Série modifiée avec succès" })
}