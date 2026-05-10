const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const authService = {
    async checkUser(email: string) {
        const response = await fetch(`${API_BASE_URL}/auth/check`, {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ email })
        });

        if (!response.ok) throw new Error("Failed to check user");
        return response.json()
    },

    async register(email: string, password: string) {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ email, password })
        })

        if (!response.ok) throw new Error("Registration failed");
        return response.json()
    }

    // async login(email: string, password: string) {

    // }
}