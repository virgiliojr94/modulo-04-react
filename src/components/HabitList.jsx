// src/components/HabitList.jsx
//
// Componente Container — gerencia estado e lógica de hábitos.
// Renderiza o formulário controlado e a lista de HabitCards.
//
// ── Conceitos do Ex 3/7: useState, formulário controlado, adicionar/remover
// ── Conceitos do Ex 4/7: useEffect + localStorage, lazy init
// ── Conceitos do Ex 5/7: handleChange unificado, useRef, validação em tempo real
//
// ⭐ PADRÕES ALÉM DO EXERCÍCIO — para aprender:
// Estão marcados com "⭐" nos comentários abaixo.

import { useEffect, useRef, useState } from 'react'
import HabitCard from './HabitCard'

// ⭐ Constante extraída — evita "magic string" repetida no código.
// Se o nome da chave mudar, muda em um lugar só.
const STORAGE_KEY = 'my-daily-habits'

// ⭐ Dados iniciais fora do componente — não são recriados a cada render.
// O array inclui 'categoria' antecipando o Ex 6/7.
const INITIAL_HABITS = [
  { id: 1, nome: 'Exercício',  descricao: 'Treino de força',    categoria: 'Saúde',     meta: 5, ativo: true,  diasFeitos: 5 },
  { id: 2, nome: 'Leitura',    descricao: 'Livro ou artigo',    categoria: 'Estudos',   meta: 7, ativo: true,  diasFeitos: 3 },
  { id: 3, nome: 'Meditação',  descricao: 'Respiração e foco',  categoria: 'Bem-estar', meta: 7, ativo: false, diasFeitos: 0 },
  { id: 4, nome: 'Hidratação', descricao: 'Beber 2L de água',   categoria: 'Saúde',     meta: 7, ativo: true,  diasFeitos: 6 },
]

// ⭐ Estado inicial do formulário extraído — facilita o reset após submit.
// Em vez de setField1(''), setField2(''), setField3('')... basta setForm(INITIAL_FORM).
const INITIAL_FORM = {
  novoNome:      '',
  novaDescricao: '',
  novaCategoria: '',
  novaMeta:      '7',   // string porque vem de <input type="number">
}

// ⭐ Função de normalização — protege contra dados corrompidos no localStorage.
// O operador ?? (nullish coalescing) retorna o lado direito só se o esquerdo
// for null ou undefined. É mais preciso que || (que também ativa com 0 e '').
// Exemplo: habit.ativo ?? true → se ativo for false, mantém false (|| viraria true)
const normalizeHabit = (habit) => ({
  id:         habit.id,
  nome:       habit.nome       ?? '',
  descricao:  habit.descricao  ?? '',
  categoria:  habit.categoria  ?? 'Geral',
  meta:       Number(habit.meta)       || 7,
  ativo:      habit.ativo      ?? true,
  diasFeitos: Number(habit.diasFeitos) || 0,
})

function HabitList() {

  // ── useState com lazy init (Ex 4/7) ─────────────────────────────────────
  // A função passada para useState executa UMA VEZ — na montagem.
  // Perfeito para leitura do localStorage, que não deve repetir a cada render.
  const [habits, setHabits] = useState(() => {
    const storedHabits = localStorage.getItem(STORAGE_KEY)

    // Nada salvo — usa os dados iniciais
    if (!storedHabits) return INITIAL_HABITS

    try {
      const parsedHabits = JSON.parse(storedHabits)

      // Proteção: garante que o que veio do localStorage é mesmo um array
      if (!Array.isArray(parsedHabits)) return []

      // ⭐ Normaliza cada hábito para garantir que todos os campos existem
      return parsedHabits.map(normalizeHabit)
    } catch {
      // JSON corrompido — reseta para vazio
      return []
    }
  })

  // ── Estado de UI — só o formulário usa, não precisa sair daqui ──────────
  const [form, setForm]         = useState(INITIAL_FORM)
  const [erroNome, setErroNome] = useState('')

  // ── useRef (Ex 5/7) — acesso direto ao DOM sem causar re-render ─────────
  const nomeInputRef = useRef(null)

  // ── useEffect (Ex 4/7) — sincroniza estado com localStorage ────────────
  // Executa sempre que habits mudar. [habits] no array de dependências.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  // ── handleChange unificado (Ex 5/7) ─────────────────────────────────────
  // Um único handler para todos os inputs via [e.target.name] (chave dinâmica).
  // ⭐ Usa a forma funcional do setter: (currentForm) => {...}
  //    Garante que sempre parte do valor mais recente, mesmo em atualizações rápidas.
  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,  // copia todos os campos existentes
      [name]: value,   // sobrescreve só o campo que mudou
    }))

    // Validação em tempo real — só para o campo nome
    if (name === 'novoNome') {
      const trimmedValue = value.trim()
      if (trimmedValue.length > 0 && trimmedValue.length < 3) {
        setErroNome('O nome deve ter pelo menos 3 caracteres.')
      } else {
        setErroNome('')
      }
    }
  }

  // ── removerHabit ─────────────────────────────────────────────────────────
  // ⭐ Usa forma funcional: (currentHabits) => filter(...)
  //    Mesmo resultado que habits.filter(), mas mais seguro em atualizações rápidas.
  //    .filter() cria um NOVO array — nunca mutamos o estado diretamente.
  const removerHabit = (id) => {
    setHabits((currentHabits) => currentHabits.filter((habit) => habit.id !== id))
  }

  // ── adicionarHabit ───────────────────────────────────────────────────────
  const adicionarHabit = (event) => {
    event.preventDefault()  // impede reload da página (comportamento padrão do form)

    // Validações antes de processar
    if (!form.novoNome.trim()) {
      alert('Informe um nome para o hábito.')
      nomeInputRef.current?.focus()  // ?. = optional chaining — seguro se ref for null
      return
    }

    if (erroNome) {
      nomeInputRef.current?.focus()
      return
    }

    // ⭐ Validação da meta antes de criar o objeto
    const meta = Number(form.novaMeta)
    const novoHabit = {
      id:         Date.now(),                           // id simples baseado em timestamp
      nome:       form.novoNome.trim(),
      descricao:  form.novaDescricao.trim(),
      categoria:  form.novaCategoria.trim() || 'Geral', // default se campo vazio
      meta:       meta >= 1 && meta <= 7 ? meta : 7,   // garante valor válido
      ativo:      true,
      diasFeitos: 0,
    }

    // ⭐ Spread com forma funcional — cria novo array, nunca muta o anterior
    setHabits((currentHabits) => [...currentHabits, novoHabit])

    // Reset do formulário e foco automático (Ex 5/7)
    setForm(INITIAL_FORM)
    setErroNome('')
    nomeInputRef.current?.focus()
  }

  // ── Estado derivado — calculado na hora, não precisa de useState ─────────
  // Se fosse const [totalHabitos, setTotalHabitos] = useState(habits.length)
  // teríamos que sincronizar manualmente. Assim, sempre está correto.
  const totalHabitos = habits.length

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <section>

      {/* Formulário controlado — value + onChange em todos os inputs */}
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
              aria-invalid={Boolean(erroNome)} // ⭐ acessibilidade — leitores de tela
            />
          </label>
          {/* && — só renderiza se erroNome não for string vazia */}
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
        {/* Ternário — dois caminhos: lista vazia ou contador */}
        {totalHabitos === 0
          ? <p>Nenhum hábito cadastrado ainda. Que tal começar?</p>
          : <p>Você tem {totalHabitos} hábito(s) cadastrado(s).</p>
        }

        {/* .map() com key={habit.id} — ID estável, nunca índice do array */}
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