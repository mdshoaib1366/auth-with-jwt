import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function ProtectedRouter({children}){
    const {token} = useAuth();

    return (
        <>
            {token ? children: <Navigate to="/signin"/>};
        </>
    );
}