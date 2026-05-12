import { useContext } from "react"
import { AuthContext } from "../provider/AuthProvider";

export default function useAuth(){

    const {user, token, login, logout} = useContext(AuthContext);

    return {
        user,
        token,
        login,
        logout
    }
}