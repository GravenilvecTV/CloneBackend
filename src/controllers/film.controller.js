import db from "../utils/prisma.js"

// async permet de faire une fonction qui va faire des instructions qui prenne du temps
// await pour dire que l'instruction s'execute à part (eviter le blocage)
export const getAllMovies = async (req, res) => {
    const films = await db.film.findMany() // tout recup
    res.json(films)
}

export const getOneMovie = async (req, res) => {
    // recuperer l'id dans les parametres
    const id = parseInt(req.params.id)

    // on va recuperer dans la liste un film avec son id
    const film = await db.film.findUnique({ 
        where: { id: id }
    })

    if (!film) {
        return res.status(404).json({ error: "Film non trouvé !" })
    }

    // film bien trouvé !
    res.json(film)
}

export const addMovie = async (req, res) => {
    // recuperer le contenu du body
    const { title, imageUrl } = req.body

    if (!title) {
        return res.status(400).send({ error: "Vous n'avez pas fournit le title" })
    }

    // ajouter à la liste
    await db.film.create({
        data: { title, imageUrl, director: "Test" }
    })

    res.status(201).json({ message: "Film ajouté avec succes" })
}

export const updateMovie = async (req, res) => {
    const id = parseInt(req.params.id)

    // on va recuperer dans la liste un film avec son id
    const film = await db.film.findUnique({
        where: { id }
    })

    if (!film) {
        return res.status(404).json({ error: "Film non trouvé !" })
    }

    // recuperer le contenu du body
    const { title } = req.body 

    // modifier le title du film
    await db.film.update({
        where: { id },
        data: { title }
    })

    res.json({ message: "Film modifié avec succes" })
}