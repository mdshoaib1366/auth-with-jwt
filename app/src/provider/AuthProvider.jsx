import { createContext, useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [cookie, setCookie, removeCookie] = useCookies();

    const login = (tokenStr) => {
        if (tokenStr) {
            setToken(tokenStr);
            const { exp } = jwtDecode(tokenStr);

            if (exp) {
                setCookie("jwt", tokenStr, {
                    path: "/",
                    expires: new Date(exp * 1000),
                    sameSite: true,
                })
            }
            return;
        }
        logout();
    };
    const logout = () => {
        setUser(null);
        setToken(null);
        removeCookie("jwt", {
            path: "/"
        })
    };

    useEffect(() => {
    if (cookie?.jwt) {
      setToken(cookie.jwt);
      const user = jwtDecode(cookie.jwt);
      setUser(user);
    }
  }, [cookie]);

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;