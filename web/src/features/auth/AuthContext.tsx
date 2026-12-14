import { createContext, useContext, useState, type ReactNode } from 'react'

type AuthContextValue = {
    token: string | null
    setToken: (token: string | null) => void
}

// 1. Context'i oluştur. Başlangıç değeri null: Provider'ın dışında kullanılırsa bunu yakalayacağız.
const AuthContext = createContext<AuthContextValue | null>(null)

// 2. Provider: state burada yaşar. `value` ile içine sarılan herkese açılır.
export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(null)
    return <AuthContext value={{ token, setToken }}>{children}</AuthContext>
}

// 3. Okuma kısayolu: component'ler bunu çağırır.
export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth, AuthProvider içinde kullanılmalı')
    return ctx
}