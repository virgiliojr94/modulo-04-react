// function CardHabito({ habito }) {
//   // Lógica ANTES do return — JavaScript puro
//   const nomeFormatado = habito.nome.toUpperCase();
//   const progresso = Math.round((habito.feitos / habito.meta) * 100);
//   const cor = progresso >= 100 ? "verde" : progresso >= 50 ? "amarelo" : "vermelho";

//   // JSX DEPOIS — limpo e legível
//   return (
//     <div className={`card card-${cor}`}>
//       <h2>{nomeFormatado}</h2>
//       <p>Progresso: {progresso}%</p>
//     </div>
//   );
// }