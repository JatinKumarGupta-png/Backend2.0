//HOOKS Layer
//UI layer only hooks se communicate karti hai aur kisi se koi fark nhi padhta hai
import { useContext } from "react"
import { AuthContext } from "../auth.context.jsx"


export function useAuth(){
    const context = useContext(AuthContext)

    return context
}