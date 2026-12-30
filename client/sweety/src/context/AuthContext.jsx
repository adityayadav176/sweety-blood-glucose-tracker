import { createContext, useEffect, useState } from "react";
import api from "../Api";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [IsLoading, setIsLoading] = useState(true)
    const [user, setuser] = useState(null)
    const loginUser = async({email, password}) => {
        try {
            const response = await api.post("/auth/login", {
                email,
                password
            })
            
            console.log(response.data.data);
            setuser(response.data.data);
        } catch (error) {
            console.log("Login Failed", error.response?.data?.message || error.message);
            throw error
        }
    }

    const CreateAccount = async({name, email, password, role}) => {
        try {
            const response = await api.post("/auth/signup", {
                email,
                password,
                name,
                role
            })
            console.log("Account Created Successfully");
        } catch (error) {
            console.log("User Creating Failed", error.response?.data?.message || error.message);
            throw error
        }   
    }
    const getUser = async() => {
        try {
            const response = await api.get("/auth")
            setuser(response.data.data);
            console.log("User Fetched successfully");
        } catch (error) {
            console.log("User Creating Failed", error.response?.data?.message || error.message);
            setuser(null)
            throw error
        }   
    }
    const LogoutUser = async() => {
        try {
            const response = await api.post("/auth/logout")
            setuser(null);
            console.log("User logout successfully");
        } catch (error) {
            console.log("User Creating Failed", error.response?.data?.message || error.message);
            throw error
        }   
    }
    const refreshToken = async() => {
        try {
            const response = await api.post("/auth/refreshToken")
            console.log("Token Refresh successfully");
        } catch (error) {
            console.log("User Creating Failed", error.response?.data?.message || error.message);
            setuser(null)
            throw error
        }   
    }

    useEffect(() => {
        const fetchUser = async () => {
            try {
                await getUser()
            } finally {
                setIsLoading(false);
            }
        }
        fetchUser();
    }, [])

    return (
        <AuthContext.Provider value={{loginUser, CreateAccount, refreshToken, LogoutUser, getUser, user, setuser, setIsLoading, IsLoading}}>
            {children}
        </AuthContext.Provider>
    )
}