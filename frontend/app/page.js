"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../utils/axios';

export default function Dashboard() {
    const [users, setUsers] = useState([]);
    
    const [editingUser, setEditingUser] = useState(null);
    const [editFormData, setEditFormData] = useState({ username: '', email: '' });
    
    const router = useRouter();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('users/');
            setUsers(response.data);
        } catch (error) {
            router.push('/login'); 
        }
    };

    const handleDelete = async (id) => {
        if (confirm("Are you sure you want to delete this user?")) {
            try {
                await api.delete(`users/${id}/`);
                alert("User deleted successfully!");
                fetchUsers(); 
            } catch (error) {
                alert("Error deleting user.");
            }
        }
    };

    const handleEditClick = (user) => {
        setEditingUser(user); 
        setEditFormData({ username: user.username, email: user.email }); 
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put(`users/${editingUser.id}/`, editFormData);
            alert("User updated successfully!");
            setEditingUser(null); 
            fetchUsers(); 
        } catch (error) {
            alert("Error updating user. Username might exist.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        router.push('/login');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8 relative">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">User Dashboard</h1>
                    <button 
                        onClick={handleLogout}
                        className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900 font-bold"
                    >
                        Logout
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-200 text-gray-700">
                                <th className="p-3 border">ID</th>
                                <th className="p-3 border">Username</th>
                                <th className="p-3 border">Email</th>
                                <th className="p-3 border text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50 border-b text-black">
                                    <td className="p-3 border">{user.id}</td>
                                    <td className="p-3 border font-semibold">{user.username}</td>
                                    <td className="p-3 border">{user.email}</td>
                                    <td className="p-3 border flex justify-center gap-2">
                                        <button 
                                            onClick={() => handleEditClick(user)}
                                            className="bg-blue-100 text-blue-600 px-3 py-1 rounded hover:bg-blue-200 font-bold"
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(user.id)}
                                            className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 font-bold"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {users.length === 0 && (
                        <p className="text-center text-gray-500 mt-4">No users found.</p>
                    )}
                </div>
            </div>

            {}
            {editingUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h2 className="text-xl font-bold mb-4 text-black">Edit User</h2>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Username</label>
                                <input 
                                    type="text" required
                                    className="w-full p-2 border border-gray-300 rounded text-black"
                                    value={editFormData.username}
                                    onChange={(e) => setEditFormData({...editFormData, username: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                                <input 
                                    type="email" required
                                    className="w-full p-2 border border-gray-300 rounded text-black"
                                    value={editFormData.email}
                                    onChange={(e) => setEditFormData({...editFormData, email: e.target.value})}
                                />
                            </div>
                            <div className="flex gap-2 mt-4">
                                <button type="submit" className="flex-1 bg-green-600 text-white p-2 rounded hover:bg-green-700 font-bold">
                                    Save
                                </button>
                                <button type="button" onClick={() => setEditingUser(null)} className="flex-1 bg-gray-300 text-gray-800 p-2 rounded hover:bg-gray-400 font-bold">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}