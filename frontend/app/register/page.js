"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../utils/axios';

export default function Register() {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('register/', formData);
            alert("Registration Successful! Please login.");
            router.push('/login');
        } catch (error) {
            alert("Registration Failed. Username might exist.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Register</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        type="text" placeholder="Username" required
                        className="w-full p-2 border border-gray-300 rounded text-black"
                        onChange={(e) => setFormData({...formData, username: e.target.value})}
                    />
                    <input 
                        type="email" placeholder="Email" required
                        className="w-full p-2 border border-gray-300 rounded text-black"
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    <input 
                        type="password" placeholder="Password" required
                        className="w-full p-2 border border-gray-300 rounded text-black"
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-bold">
                        Register
                    </button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account? <a href="/login" className="text-blue-500 hover:underline">Login here</a>
                </p>
            </div>
        </div>
    );
}