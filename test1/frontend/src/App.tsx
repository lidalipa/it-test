import { useState, useEffect } from 'react';
import { type User } from './types/user';
import SearchBar from './components/SearchBar';
import UserList from './components/UserList';
import UserPopup from './components/UserPopup';
import { api } from './services/api';
import './App.css';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, [searchTerm]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await api.getUsers(searchTerm);
      setUsers(data);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <SearchBar onSearch={setSearchTerm} />
      {loading && <div className="loading">Загрузка...</div>}
      <UserList 
        users={users} 
        onUserClick={setSelectedUser}
      />
      {selectedUser && (
        <UserPopup 
          user={selectedUser} 
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}

export default App;