// src/components/HabitList.jsx
import { useEffect, useRef, useState } from 'react'
import HabitCard from './HabitCard'

const STORAGE_KEY = 'my-daily-habits'

const INITIAL_HABITS = [
  { id: 1, nome: 'Exercício',  descricao: 'Treino de força',    categoria: 'Saúde',     meta: 5, ativo: true,  diasFeitos: 5 },
  { id: 2, nome: 'Leitura',    descricao: 'Livro ou artigo',    categoria: 'Estudos',   meta: 7, ativo: true,  diasFeitos: 3 },
  { id: 3, nome: 'Meditação',  descricao: 'Respiração e foco',  categoria: 'Bem-estar', meta: 7, ativo: false, diasFeitos: 0 },
  { id: 4, nome: 'Hidratação', descricao: 'Beber 2L de água',   categoria: 'Saúde',     meta: 7, ativo: true,  diasFeitos: 6 },
]

const INITIAL_FORM = {
  novoNome: '',
  novaDescricao: '',
  novaCategoria: '',
  novaMeta: '7',
}

const normalizeHabit = (habit) => ({
  id: habit.id,
  nome: habit.nome ?? '',
  descricao: habit.descricao ?? '',
  categoria: habit.categoria ?? 'Geral',
  meta: Number(habit.meta) || 7,
  ativo: habit.ativo ?? true,
  diasFeitos: Number(habit.diasFeitos) || 0,
})

function HabitList() {
  const [habits, setHabits] = useState(() => {
    const storedHabits = localStorage.getItem(STORAGE_KEY)

    if (!storedHabits) {
      return INITIAL_HABITS
    }

    try {
      const parsedHabits = JSON.parse(storedHabits)

      if (!Array.isArray(parsedHabits)) {
        return []
      }

      return parsedHabits.map(normalizeHabit)
    } catch {
      return []
    }
  })

  const [form, setForm] = useState(INITIAL_FORM)
  const [erroNome, setErroNome] = useState('')
  const nomeInputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))

    if (name === 'novoNome') {
      const trimmedValue = value.trim()

      if (trimmedValue.length > 0 && trimmedValue.length < 3) {
        setErroNome('O nome deve ter pelo menos 3 caracteres.')
      } else {
        setErroNome('')
      }
    }
  }

  const removerHabit = (id) => {
    setHabits((currentHabits) => currentHabits.filter((habit) => habit.id !== id))
  }

  const adicionarHabit = (event) => {
    event.preventDefault()

    if (!form.novoNome.trim()) {
      alert('Informe um nome para o hábito.')
      nomeInputRef.current?.focus()
      return
    }

    if (erroNome) {
      nomeInputRef.current?.focus()
      return
    }

    const meta = Number(form.novaMeta)
    const novoHabit = {
      id: Date.now(),
      nome: form.novoNome.trim(),
      descricao: form.novaDescricao.trim(),
      categoria: form.novaCategoria.trim() || 'Geral',
      meta: meta >= 1 && meta <= 7 ? meta : 7,
      ativo: true,
      diasFeitos: 0,
    }

    setHabits((currentHabits) => [...currentHabits, novoHabit])
    setForm(INITIAL_FORM)
    setErroNome('')
    nomeInputRef.current?.focus()
  }

  const totalHabitos = habits.length

  return (
    <section>
      <form onSubmit={adicionarHabit} className="habit-form">
        <div>
          <label>
            Nome do hábito *
            <input
              type="text"
              name="novoNome"
              value={form.novoNome}
              onChange={handleChange}
              ref={nomeInputRef}
              aria-invalid={Boolean(erroNome)}
            />
          </label>
          {erroNome && <p style={{ color: 'red', fontSize: '0.8rem' }}>{erroNome}</p>}
        </div>
        <div>
          <label>
            Descrição
            <input
              type="text"
              name="novaDescricao"
              value={form.novaDescricao}
              onChange={handleChange}
            />
          </label>
        </div>
        <div>
          <label>
            Categoria
            <input
              type="text"
              name="novaCategoria"
              value={form.novaCategoria}
              onChange={handleChange}
            />
          </label>
        </div>
        <div>
          <label>
            Meta (dias por semana)
            <input
              type="number"
              name="novaMeta"
              min="1"
              max="7"
              value={form.novaMeta}
              onChange={handleChange}
            />
          </label>
        </div>
        <button type="submit">Adicionar hábito</button>
      </form>

      <ul>
        {totalHabitos === 0
          ? <p>Nenhum hábito cadastrado ainda. Que tal começar?</p>
          : <p>Você tem {totalHabitos} hábito(s) cadastrado(s).</p>
        }

        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            nome={habit.nome}
            descricao={habit.descricao}
            categoria={habit.categoria}
            meta={habit.meta}
            ativo={habit.ativo}
            diasFeitos={habit.diasFeitos}
            onRemover={() => removerHabit(habit.id)}
          />
        ))}
      </ul>
    </section>
  )
}

export default HabitList
