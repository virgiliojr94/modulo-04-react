// src/App.jsx
//
// Componente raiz — orquestra a estrutura da aplicação.
// Não gerencia dados. Não tem lógica de negócio.
// Só monta os blocos visuais na ordem certa.

import Header       from './components/Header'
import Footer       from './components/Footer'
import BemVindo     from './components/BemVindo'
import SecaoHabitos from './components/SecaoHabitos'
import HabitList    from './components/HabitList'

function App() {
  return (
    <div>
      <Header
        titulo="My Daily Habits"
        descricao="Construindo uma rotina melhor, um hábito por vez."
      />

      {/*
        ⚠️  BUG PROPOSITAL — Exercício 6/7
        totalHabitos está fixo como 0 porque o App não tem acesso
        ao array de hábitos que vive dentro do HabitList.
        BemVindo e HabitList são irmãos — não se comunicam via props.

        Solução: Context API (ensinada na Aula 06).
        Após o Ex 6/7, totalHabitos some daqui e o BemVindo
        lê o número diretamente do HabitsContext via useHabits().
      */}
      <BemVindo nomeUsuario="turma iteam" />

      <SecaoHabitos titulo="Meus Hábitos">
        <HabitList />
      </SecaoHabitos>

      <Footer />
    </div>
  )
}

export default App