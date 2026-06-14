
import { useState } from "react";
import { registerSchema } from "../../schemas/register-schema";
import { registerUser } from "../../repository/user-repository";

interface RegisterFormValue {

    username: string;
    password: string;
};


export const RegisterForm =   () => {

    const initialRegisterForm: RegisterFormValue = {

        username: '',
        password: '',
    };

    const [formValue, setFormValue] = useState<RegisterFormValue>(initialRegisterForm);
    const [error, setError] = useState<string | null>(null);

    const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {

        const {name, value} = event.target        
        //update state with formvalue
         setFormValue({
            ...formValue, 
            [name]: value
        })
    };

        const handleOnSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault();

        const dataToValidate = formValue;
        //Validate with Zod
        const validatedData = registerSchema.safeParse(dataToValidate)

        
        if (!validatedData.success) {
            setError('User can´t be registered')
            return;

        }

        await registerUser(validatedData.data);
    
    };

        



    return (

        <section className="register-form">
          {error && <p>{error}</p>}
            <form onSubmit={handleOnSubmit}>
                <label>
                    Username:
                    <input
                        type="text"
                        name="username"
                        value={formValue.username}
                        onChange={handleOnChange}
                    >

                    </input>
                </label>
                <label>
                    Password:
                    <input
                        type="password"
                        name="password"
                        value={formValue.password}
                        onChange={handleOnChange}
                    >

                    </input>
                    <button type="submit">Register</button>
                </label>
            </form>
        </section>

    )








}