// Change ces deux lignes, fais git push : Coolify met le site à jour tout seul.
const mot = 'Bonjour'
const couleur = 'bg-primary'

// La page : un seul mot géant sur une couleur de fond
export default function App() {
  return (
    <main className={`hero min-h-screen ${couleur}`}>
      <div className="hero-content flex-col text-center">
        <p className="badge badge-neutral badge-lg">Le mot du jour</p>
        <h1 className="text-7xl font-black sm:text-9xl">{mot}</h1>
      </div>
    </main>
  )
}
