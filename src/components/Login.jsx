import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000'; // URL do backend Node

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);

        try {
            const response = await axios.post(`${API_URL}/login`, { email, password });
            
            const token = response.data.token;
            sessionStorage.setItem('jwtToken', token); 
            
            setMessage('Login realizado com sucesso! Token armazenado.');
            console.log('Token JWT:', token);
            

        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Erro de rede ou servidor';
            setMessage(`Erro no Login: ${errorMsg}. Tente novamente.`);
            sessionStorage.removeItem('jwtToken');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <br />
                <input
                    type="password"
                    placeholder="senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <br />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Entrando...' : 'Entrar'}
                </button>
            </form>
            {message && <p style={{ color: message.startsWith('Erro') ? 'red' : 'green' }}>{message}</p>}
        </div>
    );
}

export default Login;