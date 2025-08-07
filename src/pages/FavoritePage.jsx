import { useState, useEffect } from 'react';
import MangaCard from '../components/MangaCard';

function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(savedFavorites);
  }, []);

  const toggleFavorite = (manga) => {
    const updatedFavorites = favorites.filter(m => m.title !== manga.title);
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  return (
    <>
      <header className="header">
        <h1>⭐ Избранное</h1>
        <p>Ваши любимые манги</p>
      </header>

      <main className="manga-container">
        {favorites.length > 0 ? (
          favorites.map((manga, index) => (
            <MangaCard 
              key={index} 
              manga={manga} 
              isFavorite={true} 
              toggleFavorite={toggleFavorite} 
            />
          ))
        ) : (
          <p className="not-found">У вас пока нет избранных манг 😥</p>
        )}
      </main>
    </>
  );
}

export default FavoritesPage;