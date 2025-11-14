import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000'; //URL do backend Node

function PrivateData() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const fetchPrivateData = async () => {
        setError('');
        setData(null);
        setIsLoading(true);

        const token = sessionStorage.getItem('jwtToken');
        
        if (!token) {
            setError('Erro: Token não encontrado. Faça login primeiro.');
            setIsLoading(false);
            return;
        }

        try {
            const response = await axios.get(`${API_URL}/private`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            
            setData(response.data);
            setError('');
            
        } catch (err) {
            const status = err.response?.status;
            let errorMsg = 'Erro desconhecido ao acessar rota privada.';

            if (status === 401) {
                errorMsg = 'Acesso negado: 401 (Não autorizado). Token ausente.';
            } else if (status === 403) {
                errorMsg = 'Acesso negado: 403 (Proibido). Token inválido ou expirado. Faça login novamente.';
                sessionStorage.removeItem('jwtToken'); 
            } else {
                errorMsg = `Erro de rede/servidor: ${status}`;
            }

            setError(errorMsg);
            setData(null);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #333', margin: '20px' }}>
            <h2>Rota Privada (/private)</h2>
            <button onClick={fetchPrivateData} disabled={isLoading}>
                {isLoading ? 'Carregando...' : 'Acessar Rota Protegida'}
            </button>

            {error && <p style={{ color: 'red' }}>**Erro:** {error}</p>}

            {data && (
                <div style={{ marginTop: '15px', borderLeft: '3px solid green', paddingLeft: '10px' }}>
                    **Sucesso! Resposta do Servidor:**
                    <pre>{JSON.stringify(data, null, 2)}</pre>
                </div>
            )}
        </div>
    );
}

export default PrivateData;