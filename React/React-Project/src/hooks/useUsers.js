import { useState, useEffect } from "react"

function useUsers() {
    const [usuarios, setUsuarios] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        const buscarUsuario = async () => {
            try{
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                )
                const dados = await response.json()
                setUsuarios(dados)
            }
            catch (err){
                setLoading(false)
                console.error("Error: ", err)
                setError(true)
            }
            finally{
                setLoading(false)
            }
        }
        buscarUsuario()
    }, [])

    return {usuarios, loading, error}
}

export default useUsers