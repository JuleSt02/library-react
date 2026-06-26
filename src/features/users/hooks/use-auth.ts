import { loginUser } from "../repository/user-repository.ts";
import type { LoginDTO } from "../dtos/login-dto.ts";

export const useAuth = () => {
  const login = async (
    loginData: LoginDTO,
    rememberMe: boolean,
  ): Promise<void> => {
    const userSession = await loginUser(loginData);

    if (rememberMe) {
      localStorage.setItem("token", userSession.accessToken);
    } else {
      sessionStorage.setItem("token", userSession.accessToken);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
  };

  const isAuthenticated = (): boolean => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    return token !== null;
  };

  return {
    login,
    logout,
    isAuthenticated,
  };
};
