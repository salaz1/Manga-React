import { useState, useEffect } from 'react';
import MangaCard from '../components/MangaCard'; 

function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(savedFavorites);
  }, []);

  const mangaList = [
    {
      title: "Solo Leveling",
      genre: "Экшен, Фэнтези",
      image: "/solo.jpg",
    },
    {
      title: "One Piece",
      genre: "Приключения, Шонен",
      image: "/one.jpg",  
    },
    {
      title: "Attack on Titan",
      genre: "Экшен, Драма",
      image: "/ataka.jpg"
    },
    {
      title: "Wind breaker",
      genre: "Фэнтези, Приключения",
      image: "/vetrolom.jpg"
    },
    
  ];

  const toggleFavorite = (manga) => {
    const isFavorite = favorites.some(m => m.title === manga.title);
    let updatedFavorites;

    if (isFavorite) {
      updatedFavorites = favorites.filter(m => m.title !== manga.title);
    } else {
      updatedFavorites = [...favorites, manga];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  const filteredManga = mangaList.filter(manga =>
    manga.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <header className="header">
        
        <h1>📚 MangaMan</h1>
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </header>

      <main className="manga-container">
        {filteredManga.length > 0 ? (
          filteredManga.map((manga, index) => (
            <MangaCard 
              key={index} 
              manga={manga} 
              isFavorite={favorites.some(m => m.title === manga.title)}
              toggleFavorite={toggleFavorite}
            />
          ))
        ) : (
          <p className="not-found">Ничего не найдено 😥</p>
        )}
      </main>
    </>
  );
}
export default HomePage;