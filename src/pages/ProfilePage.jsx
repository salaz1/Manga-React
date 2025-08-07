import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function ProfilePage() {
 const [user, setUser] = useState({
  name: 'Пользователь',
  email: 'user@mangaman.ru',
  avatar: '/default-avatar.png',
  level: 15,
  favoritesCount: 24,
  readingProgress: 156,
  joinedDate: '15.01.2023',
  
  friends: 3,
  followers: 128,
  following: 3,
  socialLinks: {
    vk: '',
    telegram: ''
  }
});

  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);  
  const handleAcceptRequest = (requestId) => {
  setFriendRequests(prev => prev.filter(req => req.id !== requestId));
  
};
  
const [friendRequests, setFriendRequests] = useState([
  { id: 1, name: 'MangaLover', avatar: '/avatars/avatar1.jpg', mutualFriends: 5 },
  { id: 2, name: 'AnimeFan2000', avatar: '/avatars/user4.jpg', mutualFriends: 2 }
]);
  return (
    <div className="profile-container">
      
      <div className="profile-sidebar">
        <div className="user-card">
          <img src='/avatar.jpg' alt="Аватар" className="user-avatar" />
          <h2>{user.name}</h2>
          <p className="user-level">Уровень: {user.level}</p>
        </div>
        
        <nav className="profile-nav">
          <button 
            className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Профиль
          </button>
          <button 
            className={`nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            Избранное
          </button>
          <button 
            className={`nav-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            История
          </button>
          <button 
            className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Настройки
          </button>
           <button 
    className={`nav-btn ${activeTab === 'friends' ? 'active' : ''}`}
    onClick={() => setActiveTab('friends')}
  >
    Друзья
  </button>
  <button 
    className={`nav-btn ${activeTab === 'social' ? 'active' : ''}`}
    onClick={() => setActiveTab('social')}
  >
    Соцсети
  </button>
        </nav>
      </div>

      
      <div className="profile-content">
        {activeTab === 'profile' && (
          <div className="tab-content">
            <h1>Мой профиль</h1>
            {isEditing ? (
              <div className="edit-form">
                <div className="form-group">
                  <label>Имя:</label>
                  <input 
                    type="text" 
                    value={user.name}
                    onChange={(e) => setUser({...user, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input 
                    type="email" 
                    value={user.email}
                    onChange={(e) => setUser({...user, email: e.target.value})}
                  />
                </div>
                <div className="form-actions">
                  <button className="save-btn" onClick={() => setIsEditing(false)}>
                    Сохранить
                  </button>
                  <button className="cancel-btn" onClick={() => setIsEditing(false)}>
                    Отмена
                  </button>
                  
                </div>
              </div>
            ) : (
              <div className="profile-info">
                <div className="info-item">
                  <span className="info-label">Имя:</span>
                  <span className="info-value">{user.name}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{user.email}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Дата регистрации:</span>
                  <span className="info-value">{user.joinedDate}</span>
                </div>
                <button 
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  Редактировать профиль
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="tab-content">
            <h1>Избранное ({user.favoritesCount})</h1>
            <div className="favorites-grid">
              
              <div className="empty-state">
                <p>У вас пока нет избранных манг</p>
                <Link to="/" >
                  <button className="discover-btn"
                  onClick={() => setIsEditing(true)}>
                  Открыть каталог
                </button>   
                </Link>
              </div>
            </div>
          </div>
        )}

         {activeTab === 'history' && (
          <div className="tab-content">
            <h1>История чтения</h1>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${Math.min(user.readingProgress, 100)}%` }}
              ></div>
              <span className="progress-text">
                {user.readingProgress} глав прочитано
              </span>
            </div>
            <div className="history-list">
              
              <div className="history-item">
                <span>Solo Leveling - Глава 125</span>
                <span>2 дня назад</span>
              </div>
              <div className="history-item">
                <span>Attack on Titan - Глава 85</span>
                <span>1 неделю назад</span>
              </div>
            </div>
          </div>
        )} 

        {activeTab === 'settings' && (
          <div className="tab-content">
            <h1>Настройки</h1>
            <div className="settings-form">
              <div className="form-group">
                <label>Тема оформления:</label>
                <select>
                  <option>Светлая</option>
                  <option>Тёмная</option>
                  <option>Системная</option>
                </select>
              </div>
              <button className="logout-btn"
              onClick={() => setIsEditing(true)}>
                Выйти из аккаунта
              </button>
            </div>
          </div>
        )}
        {activeTab === 'friends' && (
  <div className="tab-content">
    <div className="friends-header">
      <h1>Друзья</h1>
      <div className="friends-stats">
        <span>{user.friends} друзей</span>
        <span>{user.followers} подписчиков</span>
        <span>{user.following} подписок</span>
      </div>
    </div>

    <div className="friends-tabs">
      <button className="friends-tab active">Все друзья</button>
      <button 
      
  className="friends-tab"
  onClick={() => setActiveTab('requests')} 
>
  
  Заявки ({friendRequests.length})
</button>

    </div>
    <div className="friends-grid">
      <div className="friend-card">
        <img src="/avatar.jpg" alt="Друг" className="friend-avatar" />
        <div className="friend-info">
          <h3>Малик</h3>
          <p>2 общих </p>
          <div className="friend-actions">
            <button className="friend-btn message">Написать</button>
            <button className="friend-btn remove">Удалить из друзей</button>
          </div>
        </div>
      </div>
      <div className="friend-card">
        <img src="/avatar.jpg" alt="Друг" className="friend-avatar" />
        <div className="friend-info">
          <h3>Секрет Виктора</h3>
          <p>2 общих </p>
          <div className="friend-actions">
            <button className="friend-btn message">Написать</button>
            <button className="friend-btn remove">Удалить из друзей</button>
          </div>
        </div>
      </div>
      <div className="friend-card">
        <img src="/avatar.jpg" alt="Друг" className="friend-avatar" />
        <div className="friend-info">
          <h3>Khalopenyo</h3>
          <p>Нет общих </p>
          <div className="friend-actions">
            <button className="friend-btn message">Написать</button>
            <button className="friend-btn remove">Удалить из друзей</button>
          </div>
        </div>
      </div>
      
    </div>
  </div>
)}

{activeTab === 'social' && (
  <div className="tab-content">
    <h1>Социальные сети</h1>   
    <div className="social-connect">
      <div className="social-service">
        <img src="/icons/wk.jpg" alt="VK" />
        <div>
          <h3>ВКонтакте</h3>
          {user.socialLinks.vk ? (
            <p>Подключен</p>
          ) : (
            <button className="connect-btn">Подключить</button>
          )}
        </div>
      </div>
      <div className="social-service">
        <img src="/icons/telegram.jpg" alt="Telegram" />
        <div>
          <h3>Телеграмм</h3>
          {user.socialLinks.telegram ? (
            <p>Подключен</p>
          ) : (
            <button className="connect-btn">Подключить</button>
          )}
        </div>
      </div>
       <div className="social-service">
        <img src="/icons/instagram.jpg" alt="Telegram" />
        <div>
          <h3>Инстаграм</h3>
          {user.socialLinks.telegram ? (
            <p>Подключен</p>
          ) : (
            <button className="connect-btn">Подключить</button>
          )}
        </div>
      </div>
    </div>
  </div>
)}
      </div>
    </div>
  );
}
export default ProfilePage;