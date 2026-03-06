import { createContext, useState } from "react";
import useUsers from "../hooks/useUsers";
import useSearchDebouncer from "../hooks/useSearchDebouncer";

export const UserContext = createContext() 

export function UserProvider({children}){
    // Busca os usuarios na API
    const {usuarios, loading, error} = useUsers()

    // Filtra os usuarios na barra de pesquisa
    const [search, setSearch] = useState('')
    const debouncedSearch = useSearchDebouncer(search)

    return (
        <UserContext.Provider value={{usuarios, loading, error, debouncedSearch, search, setSearch}}>
            {children}
        </UserContext.Provider>
    )
}