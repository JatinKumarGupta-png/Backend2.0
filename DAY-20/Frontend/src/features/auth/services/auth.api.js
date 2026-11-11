
import axios from "axios";
//ye file direct backend se connected hai aur backend ke endpoints ko call kar rahi hai
//API Layer

const api = axios.create({
    baseURL: "http://localhost:5000",
    withCredentials: true
})


export async function register(username, email, password) {
    try {
        const response = await api.post("/api/auth/register", {
            username,
           email,
           password,

        })
        return response.data
    }
    catch (err){
        throw err
    }
}

 export async function login(username, password){
      try {
        const response = await api.post("/api/auth/login", {
            username,
            password,
           })
           return response.data
      }
       catch (err){
          throw err
      }
}

export async function getMe() {
    try{
        const response = await api.get("/api/auth/get-me")
        return response.data
    }
    catch (err){
        throw err
    }
}