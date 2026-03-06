/*
  Esse projeto é para aprender os diversos conceitos de React e algumas de suas funcionalidades:
    1)Hooks - são funções que permitem conectar recursos de React em componentes de função,
      usadas normalmente em componentes react do tipo .jsx e outros custom Hooks, os utilizados nesse
      projeto são:
        useState (cria estado de algum valor), 
        useEffect (executa um trecho de código toda vez que uma variável muda ou um componente renderiza), 
        useMemo (evita o re-calculo de trechos do código)
        custom (personalizados)

    2)Components - trechos da UI que aparecem no aplicativo que pode ter funções dentro delas e realizar
      operações com javascript, a base de toda aplicação em ReactJS

    3)Context - método para resolver problemas de Prop Dripping (demora de passagem de parâmetros, funções
      e propriedade de pai para filho), ele é dividido em 3 estruturas principais:
        Contexto (Cria o contexto para ser utilizado nos componentes, é um component à parte)
        Provider (O pai provedor das propriedades para os filhos)
        Consumidor (O filho que vai utilizar as propriedades do pai)
    
  Além disso, serviu de prática para alguns conceitos como assíncronia e sincronia, fetch em API's, estilização
  de site com CSS e html e estruturação de um projeto profissional

*/

import "./App.css"

import { useContext } from "react"
import { UserContext } from "./context/UserContext.jsx"
import SearchBar from "./components/SearchBar.jsx"
import UserList from "./components/UserList.jsx"
import LoadingSpinner from "./components/LoadingSpinner.jsx"

function App() {

  const {loading, error, setSearch} = useContext(UserContext)

  if(error) {
    return(
      <div className="container">
        <div className="card">
          <h1>Erro ao carregar usuários</h1>
        </div>
      </div>
    ) 
  }

  if (loading) {
    return(
      <div className="container">
        <div className="card">
          <div className="loading">
            <h1>Carregando usuários...</h1>
            <LoadingSpinner></LoadingSpinner>
          </div>
        </div>
      </div>
    ) 
  }

  return (
      <div className="container">
        <div className="card">
          <h1>Lista de Usuários</h1>
          <SearchBar />
          <UserList/>

        </div>
        <button className="cleanListBtn" onClick={(e) => setSearch('')}>Limpar lista</button>
      </div>
  )
}

export default App