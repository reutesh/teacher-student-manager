import { createContext, useContext, useState } from "react"

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [teacher, setTeacher] = useState(null)

    const login = (teacherData) => setTeacher(teacherData)
    const logout = () => setTeacher(null)

    return (
        <AuthContext.Provider value={{ teacher, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)