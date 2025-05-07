import { SignUpUser } from './apiInterfaces';

async function loginUser (userInf:SignUpUser){
        const response = await fetch(`${process.env.CTP_API_URL}/${process.env.CTP_PROJECT_KEY}/me/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userInf.token}`
            },
            body: JSON.stringify({
                email: userInf.email,
                password: userInf.password,
            })
        });
        if (!response.ok) {
            throw new Error(`Error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        return data
    }

export default loginUser