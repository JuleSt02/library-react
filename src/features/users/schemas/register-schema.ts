import * as z from "zod";

export const registerSchema = z.object ({
    
    username: z.string().min(4, "Username must have at least 4 characters"),
    password: z.string().min(6, "Password must have at least 6 characters")
}

)