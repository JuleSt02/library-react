import { useState } from "react";
import { AuthContextValue } from "./auth-context";

//receives App aas prop
interface AuthProviderProps {
  children: React.ReactNode;
}
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setLogin] = useState(false);

  const login = () => {
    setLogin(true);
  };
};
