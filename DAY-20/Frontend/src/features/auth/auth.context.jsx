//STATE Layer

import {createContext, useState,useEffect} from "react"
import{login, register, getMe} from "./services/auth.api.js"


export const AuthContext = createContext()

export function AuthProvider({children}){
//authprovider ki hame poore application me hi jarurat padti hai isliye ham ese app.jsx file me emport karenge aur app.jsx file me wrap karenge
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(false)

    const handleLogin = async (username,password)=>{

        setLoading(true)
        try{
            const response = await login(username,password)
            setUser(response.user)
            return response
        }
        catch(err){
            throw err
        }
        finally{
            setLoading(false)
        }
    }

    const handleRegister = async (username,email,password)=>{
        setLoading(true)

        try{
            const response = await register(username,email,password)
            setUser(response.user)  
        }
        catch(err){
            throw err
        }
        finally{
            setLoading(false)
        }
    }    

    return (
        <AuthContext.Provider value={{user,loading,handleLogin,handleRegister}}>
            {children}
        </AuthContext.Provider>
    )

}   