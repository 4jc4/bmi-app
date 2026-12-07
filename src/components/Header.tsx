import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'

function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // sem armazenamento: o tema muda, mas não fica salvo
    }
    setDark(next)
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={dark ? 'Usar tema claro' : 'Usar tema escuro'}
      className="ml-auto"
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  )
}

export function Header() {
  return (
    <header className="flex items-center gap-3">
      <svg viewBox="0 0 44 44" className="size-11" aria-hidden="true">
        <rect
          width="44"
          height="44"
          rx="12"
          className="fill-brand-deep dark:fill-primary"
        />
        <path
          d="M10 29A12 12 0 0 1 34 29"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          className="stroke-brand-secondary dark:stroke-brand-deep"
        />
        <line
          x1="22"
          y1="29"
          x2="29"
          y2="19.5"
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-brand-deep-foreground dark:stroke-brand-deep"
        />
        <circle
          cx="22"
          cy="29"
          r="3"
          className="fill-brand-deep-foreground dark:fill-brand-deep"
        />
      </svg>

      <h1 className="text-4xl font-black tracking-tighter text-foreground">
        IMC<span className="text-brand-secondary">.</span>
        <span className="text-primary">fit</span>
      </h1>

      <ThemeToggle />
    </header>
  )
}
