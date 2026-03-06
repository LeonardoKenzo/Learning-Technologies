import { useContext } from "react"
import { UserContext } from "../context/UserContext"

function SearchBar() {
    const { search, setSearch} = useContext(UserContext)

    return (<input className="searchBar" type="text" placeholder="Pesquise o usuário..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}/>
)}

export default SearchBar