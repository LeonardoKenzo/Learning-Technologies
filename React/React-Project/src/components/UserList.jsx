import { useMemo, useContext } from "react"
import { UserContext } from "../context/UserContext.jsx"
import UserCard from "./UserCard.jsx"

function UserList(){
    const {usuarios, debouncedSearch} = useContext(UserContext)

    const filteredUsers = useMemo(() => {
        return usuarios.filter(({name}) => (
            (name.toLowerCase()).includes(debouncedSearch.toLowerCase())
        ))
    }, [usuarios, debouncedSearch])

    if (filteredUsers.length === 0) {
        return <h2>Nenhum usuário encontrado</h2>
    }

    return filteredUsers.map(({ id, name, username }) => (
        <UserCard key={id} name={name} username={username} />
    ))
}

export default UserList