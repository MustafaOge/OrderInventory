import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { Navigate } from "react-router";

export function RequireAuth({ children }: { children: ReactNode }) {
    const { token } = useAuth();

    if (token === null) return <Navigate to="/giris" replace />
    return children
}