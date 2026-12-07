import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const bmiSchema = z.object({
  weight: z
    .number({ error: 'Informe o peso' })
    .min(20, 'Peso mínimo: 20 kg')
    .max(500, 'Peso máximo: 500 kg'),
  height: z
    .number({ error: 'Informe a altura' })
    .min(50, 'Altura mínima: 50 cm')
    .max(250, 'Altura máxima: 250 cm'),
})

export type BmiFormData = z.infer<typeof bmiSchema>

export function BmiForm({
  onCalculate,
}: {
  onCalculate: (data: BmiFormData) => void
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BmiFormData>({
    resolver: zodResolver(bmiSchema),
  })

  return (
    <form onSubmit={handleSubmit(onCalculate)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="weight">Peso (kg)</Label>
          <Input
            id="weight"
            type="number"
            inputMode="decimal"
            step="0.1"
            placeholder="70"
            aria-invalid={!!errors.weight}
            {...register('weight', { valueAsNumber: true })}
          />
          {errors.weight && (
            <p role="alert" className="text-sm text-destructive">
              {errors.weight.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="height">Altura (cm)</Label>
          <Input
            id="height"
            type="number"
            inputMode="decimal"
            placeholder="175"
            aria-invalid={!!errors.height}
            {...register('height', { valueAsNumber: true })}
          />
          {errors.height && (
            <p role="alert" className="text-sm text-destructive">
              {errors.height.message}
            </p>
          )}
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full">
        Calcular
      </Button>
    </form>
  )
}
