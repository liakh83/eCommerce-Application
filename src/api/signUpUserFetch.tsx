import { SignUpUser } from './apiInterfaces';

async function signUpUser (userInf:SignUpUser){
        const response = await fetch(`${process.env.CTP_API_URL}/${process.env.CTP_PROJECT_KEY}/me/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userInf.token}`
            },
            body: JSON.stringify({
                email: userInf.email,
                firstName: userInf.firstName,
                lastName: userInf.lastName,
                password: userInf.password,
            })
        });
        if (!response.ok) {
            throw new Error(`Error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        return data
    }

export default signUpUser