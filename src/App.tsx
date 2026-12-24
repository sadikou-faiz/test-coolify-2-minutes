// Les bouquets de la boutique : une photo, un nom, un prix
const bouquets = [
  { nom: 'Lueur du soir', texte: 'Marguerites douces dans un vase blanc.', prix: 29, photo: '/fleurs/lueur-du-soir.jpg' },
  { nom: 'Jardin de roses', texte: 'Rose rouge et bougainvillier en vase de verre.', prix: 45, photo: '/fleurs/jardin-de-roses.jpg' },
  { nom: "Éclat d'automne", texte: 'Chrysanthèmes rouges, blancs et jaunes.', prix: 35, photo: '/fleurs/eclat-d-automne.jpg' },
]

// La page : un titre, puis une carte par bouquet
export default function App() {
  return (
    <main className="min-h-screen bg-base-200">
      <header className="hero py-16">
        <div className="hero-content text-center">
          <div>
            <h1 className="text-5xl font-black">Atelier Pétales</h1>
            <p className="mt-4 text-lg opacity-70">Des bouquets frais, composés chaque matin.</p>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 md:grid-cols-3">
        {bouquets.map((b) => (
          <article key={b.nom} className="card bg-base-100 shadow-xl">
            <figure className="aspect-[3/4]">
              <img src={b.photo} alt={b.nom} className="h-full w-full object-cover" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{b.nom}</h2>
              <p className="opacity-70">{b.texte}</p>
              <p className="badge badge-primary badge-lg mt-2">{b.prix} €</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
