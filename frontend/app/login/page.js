"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../utils/axios';

export default function Login() {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('login/', formData);
            localStorage.setItem('access', response.data.access);
            localStorage.setItem('refresh', response.data.refresh);
            router.push('/');
        } catch (error) {
            alert("Invalid Credentials. Please try again.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        type="text" placeholder="Username" required
                        className="w-full p-2 border border-gray-300 rounded text-black"
                        onChange={(e) => setFormData({...formData, username: e.target.value})}
                    />
                    <input 
                        type="password" placeholder="Password" required
                        className="w-full p-2 border border-gray-300 rounded text-black"
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                    <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 font-bold">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}