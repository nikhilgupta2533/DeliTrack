import axios from 'axios';

async function run() {
    const email = 'rider7@test.com';
    try {
        const regRes = await axios.post('http://localhost:8080/api/auth/signup', {
            username: 'rider7',
            email: email,
            password: 'password',
            roles: ['delivery']
        });
        console.log("Registered:", regRes.data);

        const loginRes = await axios.post('http://localhost:8080/api/auth/signin', {
            email: email,
            password: 'password'
        });
        const token = loginRes.data.token;
        console.log("Logged in. Token:", token.substring(0, 10) + "...");
        
        const putRes = await axios.put('http://localhost:8080/api/orders/3/status?status=OUT_FOR_DELIVERY', {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log("Success:", putRes.data);
    } catch(e) {
        console.log("Error:", e.response ? e.response.data : e.message);
    }
}
run();
