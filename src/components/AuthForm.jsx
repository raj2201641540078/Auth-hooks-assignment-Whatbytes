import React from 'react';
import { useAuth } from '../hooks/useAuth';

export default function AuthForm({ type }) {
    const { login, logout, isAuthenticated } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;
        if (type === 'login') {
            login(username, password);
        } else {
            // placeholder for signup logic
            console.log('Signup', username);
        }
    };

    if (isAuthenticated) {
        return (
            <div>
                <p>You are logged in.</p>
                <button onClick={logout}>Logout</button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Username: </label>
                <input name="username" type="text" required />
            </div>
            <div>
                <label>Password: </label>
                <input name="password" type="password" required />
            </div>
            <button type="submit">{type === 'login' ? 'Login' : 'Sign Up'}</button>
        </form>
    );
}
