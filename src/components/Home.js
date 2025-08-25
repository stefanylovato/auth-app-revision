import React from "react";
import { useContext } from "react";
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';

function Home() {
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        Cookies.remove('token');
        Cookies.remove('user');
        setUser(null);
        navigate('/login');
    }

    if (!user) return <p>Loading...</p>;

    return (
        <div>
            <h1>Welcome, {user.email || 'User'}!</h1>
            <p>You are logged in</p>
            <button onClick={handleLogout} style={{ marginTop: '1rem' }}>Logout</button>
        </div>
    );
}

export default Home;