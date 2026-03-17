import Header    from './components/Header'
import Footer    from './components/Footer'
import BemVindo  from './components/BemVindo'
import SecaoHabitos from './components/SecaoHabitos'
import HabitList from './components/HabitList'
import Contador from './components/Contador'


function App() {
 return (
   <div>
    <Contador />
     <Header />
     <BemVindo nomeUsuario="turma iteam" />
     <SecaoHabitos titulo="Meus Hábitos">
       <HabitList />
     </SecaoHabitos>
     <Contador />
     <Footer />
   </div>
   
 )
}


export default App