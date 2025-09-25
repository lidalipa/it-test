import { type User } from '../types/user';

const API_URL = 'http://localhost:3000';

export const api = {
  async getUsers(searchTerm?: string): Promise<User[]> {
    const url = searchTerm 
      ? `${API_URL}/?term=${encodeURIComponent(searchTerm)}`
      : `${API_URL}/`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Ошибка загрузки данных');
    
    const result = await response.json();
    return result.data;
  }
};