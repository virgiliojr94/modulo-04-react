// src/components/BemVindo.jsx
//
// Componente Presentational — recebe dados via props e exibe.
// Não acessa estado global. Não faz chamadas externas.
//
// ⚠️  ESTADO ATUAL (até o Ex 5/7):
// totalHabitos chega via prop do App — mas o App não tem esse dado.
// O número que aparece aqui está desconectado da realidade.
// Isso é o "prop drilling problem" que o Ex 6/7 vai resolver
// com Context API: o BemVindo vai chamar useHabits() diretamente.

const BemVindo = ({ nomeUsuario, totalHabitos }) => {
  // Formatação antes do return — a "cozinha"
  const nomeFormatado = nomeUsuario.toUpperCase()

  // Estado derivado — calculado na hora, nunca um useState separado
  // Se totalHabitos não vier (undefined), mostra mensagem de boas-vindas
  const mensagem = totalHabitos != null
    ? (totalHabitos > 0
        ? `Você tem ${totalHabitos} hábito(s) cadastrado(s).`
        : 'Nenhum hábito cadastrado ainda. Que tal começar?')
    : 'Bem-vindo ao My Daily Habits!'

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Olá, {nomeFormatado}!</h2>
      <p>{mensagem}</p>
    </div>
  )
}

export default BemVindo