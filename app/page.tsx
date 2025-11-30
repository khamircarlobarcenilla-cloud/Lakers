"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './component/Header';
import Inputs from './component/Inputs';
import Buttons from './component/Buttons';
import UserList from './component/List';

const API_URL = "http://localhost:3001/users";

type User = {
    id: number;
    name: string;
    position: string;
};

export default function Home() {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [userList, setUserList] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setUserList(response.data);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error fetching data";
      setError(message);
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async () => {
    if (name.trim() === '') {
      setError("Please enter a name.");
      return;
    }

    const newUser = { name: name.trim(), position: position.trim() };

    try {
      await axios.post(API_URL, newUser);
      await fetchUsers(); 
      setName('');
      setPosition('');
      setError(null);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save.";
      setError(message);
      console.error(error);
    }
  };

  const handleDelete = async (index: number) => {
        const idToDelete = userList[index].id;
        try {
            await axios.delete(`${API_URL}/${idToDelete}`);
            setUserList(prevList => prevList.filter((_, i) => i !== index));
        } catch (error) {
            alert("Failed to delete.");
        }
    };

    const handleEdit = async (index: number) => {
        const currentUser = userList[index];
        const idToEdit = currentUser.id; 
        
        const newName = prompt("Edit Name:", currentUser.name);
        const newPosition = prompt("Edit Position (PG, SG, SF, PF, C):", currentUser.position);

        if (newName !== null && newPosition !== null) {
            const updatedUser = { name: newName, position: newPosition };
            try {
                await axios.put(`${API_URL}/${idToEdit}`, updatedUser);
                fetchUsers();
            } catch (error) {
                alert("Failed to update.");
            }
        }
    }

  return (
    <main className="min-h-screen bg-linear-to-br from-purple-900 via-yellow-500 to-purple-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Header title="Lakers User Management" />
        
     
        <div className="bg-linear-to-br from-purple-900 to-purple-800 rounded-2xl shadow-2xl p-8 border-4 border-yellow-400 mb-6">
          <h3 className="text-2xl font-bold text-yellow-300 mb-4 drop-shadow-neon">Submitted Players</h3>
          {loading ? (
            <p className="text-yellow-200 text-center">Loading...</p>
          ) : userList.length === 0 ? (
            <p className="text-yellow-200 text-center">No Players yet. Add one to get started!</p>
          ) : (
            <UserList users={userList}  onDelete={handleDelete} onEdit={handleEdit} />
          )}
        </div>

       
        <div className="bg-linear-to-br from-purple-900 to-purple-800 rounded-2xl shadow-2xl p-8 border-4 border-yellow-400">
          <h2 className="text-2xl font-bold text-yellow-300 mb-4 drop-shadow-neon">Add New Player</h2>
          <Inputs name={name} position={position} setName={setName} setPosition={setPosition} />
          <div className="mt-4">
            <Buttons name="Submit" onClick={handleSubmit} />
          </div>
          {error && <p className="text-red-400 mt-3 text-center font-semibold">{error}</p>}
        </div>
      </div>
      <style jsx global>{`
        .drop-shadow-neon {
          text-shadow: 0 0 10px rgba(250, 204, 21, 0.8), 0 0 20px rgba(139, 92, 246, 0.6);
        }
        body {
          background: linear-gradient(135deg, #581c87 0%, #eab308 50%, #5b21b6 100%);
          min-height: 100vh;
        }
      `}</style>
    </main>
  );
}