import { useContext, createContext, useState } from "react";
import { loginUserApi, logoutUserApi, registerUserApi } from "../api/authApi"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    const register = async (formData) => {
        const data = await registerUserApi(formData);
        setUser(data)
        return data
    };

    const login = async (credentials) => {
        const data = await loginUserApi(credentials)
        setUser(data)
        return data;
    }

    const logout = async () => {
        await logoutUserApi()
        setUser(null)
    }

    return(
        <AuthContext value={{user, register, login, logout}}>
            {children}
        </AuthContext>
    )
};

export const useAuth = () => useContext(AuthContext)