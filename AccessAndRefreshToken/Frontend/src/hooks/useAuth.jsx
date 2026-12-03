import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { axiosInstance } from "../config/axiosInstance";
import { useDispatch } from "react-redux";
import { addUser } from "../state/authReducer";

export const useAuth = () => {
    const navigate = useNavigate();
    let dispatch = useDispatch()

    const {register, handleSubmit, 
        fromState: {errors},
    } = useForm();

    const onLogin = async (data) => {
        try {
            let res = await axiosInstance.post("/api/auth/login",data);
            console.log("res from login", res);
            dispatch(addUser(res.data.user));
        }catch (error) {
        console.log("error in login" , error);
        }
    };

    const onRegister = async (data) =>{
        try {
            let res = await axiosInstance.post("/api/auth/register", data);
            console.log("res from register", res)
        } catch (error) {
            console.log("error in register", error)
            
        }
    }

    return {
        register,
        handleSubmit,
        onLogin,
        onRegister,
        errors,
        navigate
    }
}