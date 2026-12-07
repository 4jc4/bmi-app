import { useEffect, useRef, useState } from 'react'
import { BmiForm, type BmiFormData } from './components/BmiForm'
import { BmiResult } from './components/BmiResult'
import { Header } from './components/Header'

export default function App() {
  const [data, setData] = useState<BmiFormData | null>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  // No celular o resultado pode ficar fora da tela: rola até ele a cada cálculo
  useEffect(() => {
    if (data) resultRef.current?.scrollIntoView({ block: 'nearest' })
  }, [data])

  return (
    <main className="mx-auto min-h-dvh max-w-xl space-y-10 px-4 py-12">
      <Header />
      <section className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <BmiForm onCalculate={setData} />
      </section>
      {data && (
        <div ref={resultRef}>
          <BmiResult {...data} />
        </div>
      )}
    </main>
  )
}
