import type { BmiFormData } from './BmiForm'

function getCategory(bmi: number) {
  if (bmi < 18.5) {
    return {
      label: 'Abaixo do peso',
      style: 'bg-bmi-underweight text-bmi-underweight-foreground',
    }
  }
  if (bmi < 25) {
    return {
      label: 'Peso normal',
      style: 'bg-bmi-normal text-bmi-normal-foreground',
    }
  }
  if (bmi < 30) {
    return {
      label: 'Sobrepeso',
      style: 'bg-bmi-overweight text-bmi-overweight-foreground',
    }
  }
  return {
    label: 'Obesidade',
    style: 'bg-bmi-obese text-bmi-obese-foreground',
  }
}

// A escala vai de IMC 15 a 40; valores fora disso ficam nas pontas.
function getMarkerPosition(bmi: number) {
  const limited = Math.min(Math.max(bmi, 15), 40)
  return ((limited - 15) / 25) * 100
}

export function BmiResult({ weight, height }: BmiFormData) {
  // Arredonda antes de escolher a faixa, para o número e a faixa coincidirem
  const bmi = Math.round((weight / (height / 100) ** 2) * 10) / 10
  const { label, style } = getCategory(bmi)

  return (
    <section
      role="status"
      className="space-y-4 rounded-xl bg-brand-deep p-6 text-brand-deep-foreground"
    >
      <p className="text-sm">Seu IMC</p>

      <p className="text-5xl font-black tracking-tighter">
        {bmi.toLocaleString('pt-BR', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}
      </p>

      <span
        className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${style}`}
      >
        {label}
      </span>

      {/* Escala: 15–18,5 | 18,5–25 | 25–30 | 30–40 */}
      <div className="relative py-1" aria-hidden="true">
        <div className="flex h-3 overflow-hidden rounded-full">
          <div className="w-[14%] bg-bmi-underweight" />
          <div className="w-[26%] bg-bmi-normal" />
          <div className="w-[20%] bg-bmi-overweight" />
          <div className="w-[40%] bg-bmi-obese" />
        </div>
        <div
          className="absolute top-0 h-5 w-1 -translate-x-1/2 rounded-full bg-brand-deep-foreground"
          style={{ left: `${getMarkerPosition(bmi)}%` }}
        />
      </div>

      <p className="text-xs opacity-80">
        Para adultos (19 anos ou mais). O IMC é uma referência geral e não
        substitui a avaliação de um profissional de saúde.
      </p>
    </section>
  )
}
