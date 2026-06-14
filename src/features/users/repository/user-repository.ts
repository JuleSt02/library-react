
import type  { RegisterDTO} from "../dtos/register-dto";
import type { LoginDTO, LoginResponseDTO } from "../dtos/login-dto";

export const registerUser = async (user: RegisterDTO): Promise<void> => {

    const url = 'http://localhost:8000/auth/register';

        
    const response = await fetch(url, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });
    
    if (!response.ok) {
        const data = await response.json();
        throw new Error((data.message ?? 'Unknown error'))
    }


    
}

export const loginUser = async (credentials: LoginDTO): Promise<LoginResponseDTO> => {
  const url = "http://localhost:8000/auth/login";

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message ?? "Unknown error");
  }

  return data;
};