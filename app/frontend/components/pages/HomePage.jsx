import Button from '../atoms/Button'

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-4xl font-bold text-brand">VeggieScan</h1>
      <p>Scanne un produit, découvre s'il est vegan.</p>
      <Button>Scanner un produit</Button>
    </main>
  )
}
