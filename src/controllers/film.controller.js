const films = [
    { id: 1, title: "Inception" },
    { id: 2, title: "Matrix" },
    { id: 3, title: "Interstellar" },
    { id: 4, title: "Les bronzés 3" }
]

export const getAllMovies = (req, res) => {
    res.json(films)
}

export const getOneMovie = (req, res) => {
    // recuperer l'id dans les parametres
    const id = parseInt(req.params.id)

    // on va recuperer dans la liste un film avec son id
    const film = films.find(f => f.id === id)
    if (!film) {
        return res.status(404).json({ error: "Film non trouvé !" })
    }

    // film bien trouvé !
    res.json(film)
}

export const addMovie = (req, res) => {
    // recuperer le contenu du body
    const { title } = req.body

    if (!title) {
        return res.status(400).send({ error: "Vous n'avez pas fournit le title" })
    }

    // ajouter à la liste
    const newId = films.length + 1
    films.push({ id: newId, title: title })

    res.status(201).json({ message: "Film ajouté avec succes" })
}

export const updateMovie = (req, res) => {
    const id = parseInt(req.params.id)

    // on va recuperer dans la liste un film avec son id
    const film = films.find(f => f.id === id)
    if (!film) {
        return res.status(404).json({ error: "Film non trouvé !" })
    }

    // recuperer le contenu du body
    const { title } = req.body 

    // modifier le title du film
    film.title = title 

    res.json({ message: "Film modifié avec succes" })
}