function MangaCard({ manga, isFavorite, toggleFavorite }) {
  return (
    <div className="manga-card">
      <img src={manga.image} alt={manga.title} className="manga-image" />
      <div className="manga-info">
        <h2>{manga.title}</h2>
        <p>{manga.genre}</p>
        
        <button 
          onClick={() => toggleFavorite(manga)}
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
        >
          {isFavorite ? '★' : '☆'}
          
        </button>
        
      </div>
    </div>
  );
}

export default MangaCard;