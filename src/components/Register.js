import React, { useState, useContext } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';

function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await fetch('https://reqres.in/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': 'reqres-free-v1',
                },
                body: JSON.stringify({ email, password }),
            });
            if (!response.ok) throw new Error('Register failed');
            const data = await response.json();
            Cookies.set('token', data.token, { expires: 1, secure: true });
            Cookies.set('user', JSON.stringify({ email, token: data.token }), { expires: 1, secure: true });
            setUser({ email, token: data.token });
            navigate('/home');
        } catch (err) {
            setError(err.message);
            // mock 
            if (email && password.length >= 6) {
                const mockToken = `mock-token-${Date.now()}`;
                Cookies.set('token', mockToken, { expires: 1, secure: true });
                Cookies.set('user', JSON.stringify({ email, token: mockToken }), { expires: 1, secure: true });
                setUser({ email, token: mockToken });
                navigate('/home');
            }
        }
    };

    return (
        <div>
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
                <button type="submit">Register</button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </form>
        </div>
    );
}

export default Register;