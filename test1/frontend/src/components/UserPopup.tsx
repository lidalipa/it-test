import { type FC } from 'react';
import { type User } from '../types/user';
import { CloseIcon } from './Icons';

interface UserPopupProps {
  user: User;
  onClose: () => void;
}

const UserPopup: FC<UserPopupProps> = ({ user, onClose }) => {
  const truncateText = (text: string, maxLength: number = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>
          <CloseIcon />
        </button>
        
        <div className="popup-name">{user.name}</div>
        
        <div className="popup-section">
          <div className="popup-item">
            <span className="popup-label">Телефон:</span>
            <span className="popup-value">{user.phone}</span>
          </div>
          <div className="popup-item">
            <span className="popup-label">Почта:</span> 
            <span className="popup-value">{user.email}</span>
          </div>
          <div className="popup-item">
            <span className="popup-label">Дата приема:</span> 
            <span className="popup-value">{user.hire_date}</span>
          </div>
          <div className="popup-item">
            <span className="popup-label">Должность:</span> 
            <span className="popup-value" title={user.position_name}>
              {truncateText(user.position_name, 60)}
            </span>
          </div>
          <div className="popup-item">
            <span className="popup-label">Подразделение:</span>
            <span className="popup-value" title={user.department}>
              {truncateText(user.department, 60)}
            </span>
          </div>
        </div>
        
        <div className="popup-section popup-additional">
          <span className="popup-label">Дополнительная информация:</span> 
          <div className="popup-value">
            {user.address}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPopup;