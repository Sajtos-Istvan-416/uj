const BACKEND_URL = 'http://localhost:4000/users'

export async function profile(username, psw, email) {
    const res = await fetch(`${BACKEND_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ username, psw, email })
    })

    const data = await res.json()

    if (data.error) {
        return data
    }
    return data

}