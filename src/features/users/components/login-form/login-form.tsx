import { useState } from "react";
import { loginSchema } from "../../schemas/login-schema.ts";
import { loginUser } from "../../repository/user-repository";
import { useAuth } from "../../hooks/use-auth.ts";

import { useNavigate } from "react-router";

interface LoginFormValue {
  username: string;
  password: string;
  rememberMe: boolean;
}

export const LoginForm: React.FC = () => {

  const initialLoginForm: LoginFormValue = {
    username: "",
    password: "",
    rememberMe: false,
  };

  const [formValue, setFormValue] =  useState<LoginFormValue>(initialLoginForm);

  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = event.target;

    setFormValue({
      ...formValue,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleOnSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validatedData = loginSchema.safeParse({
      username: formValue.username,
      password: formValue.password,
    });

    if (!validatedData.success) {
      setError("Invalid login data");
      return;
    }

        try {
        await login(validatedData.data, formValue.rememberMe);
        navigate("/books");
        } catch (error) {
        setError("Invalid username or password");
        }
    };

  return (
    <section className="login-form">

      {error && <p>{error}</p>}

      <form onSubmit={handleOnSubmit}>
        <label>
          Username:
          <input
            type="text"
            name="username"
            value={formValue.username}
            onChange={handleOnChange}
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            name="password"
            value={formValue.password}
            onChange={handleOnChange}
          />
        </label>

        <label>
          Remember me:
          <input
            type="checkbox"
            name="rememberMe"
            checked={formValue.rememberMe}
            onChange={handleOnChange}
          />
        </label>

        <button type="submit">Login</button>
      </form>
    </section>
  );
};