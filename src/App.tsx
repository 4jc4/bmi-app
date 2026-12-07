import { useState } from 'react'
import { BmiForm, type BmiFormData } from './components/BmiForm'
import { BmiResult } from './components/BmiResult'
import { Header } from './components/Header'

export default function App() {
  const [data, setData] = useState<BmiFormData | null>(null)

  return (
    <main className="mx-auto min-h-dvh max-w-xl space-y-10 px-4 py-12">
      <Header />
      <section className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <BmiForm onCalculate={setData} />
      </section>
      {data && <BmiResult {...data} />}
    </main>
  )
}
