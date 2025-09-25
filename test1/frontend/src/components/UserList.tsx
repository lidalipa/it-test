import { type FC } from 'react';
import { type User } from '../types/user';
import { PhoneIcon, EmailIcon } from './Icons';

interface UserListProps {
  users: User[];
  onUserClick: (user: User) => void;
}

const UserList: FC<UserListProps> = ({ users, onUserClick }) => {
  return (
    <div className="users-grid">
      {users.map(user => (
        <div 
          key={user.id} 
          onClick={() => onUserClick(user)}
          className="user-card"
        >
          <div className="user-name">{user.name}</div>
          <div className="user-info">
            <span className="user-icon"><PhoneIcon /></span>
            {user.phone}
          </div>
          <div className="user-info">
            <span className="user-icon"><EmailIcon /></span>
            {user.email}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;