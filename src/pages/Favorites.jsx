import { useFavorites } from "../context/FavoritesContext";
import "./Favorites.css";

function Favorites() {
  const { favorites, removeRecipe, toggleTried } = useFavorites();

  const untried = favorites.filter((r) => !r.tried);
  const tried = favorites.filter((r) => r.tried);

  return (
    <div className="favorites">
      <div className="favorites-header">
        <h1 className="favorites-title">Resep Favorit</h1>
        <p className="favorites-sub">
          {favorites.length} resep &nbsp;•&nbsp; {tried.length} sudah dicoba
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <p>📭 Belum ada resep yang disimpan.</p>
          <p>Simpan resep dari halaman Home!</p>
        </div>
      ) : (
        <>
          {untried.length > 0 && (
            <div className="favorites-section">
              <h2 className="section-label">Belum Dicoba</h2>
              {untried.map((recipe) => (
                <div key={recipe.id} className="fav-card">
                  <img src={recipe.image} alt={recipe.title} className="fav-image" />
                  <div className="fav-info">
                    <span className="fav-category">{recipe.category}</span>
                    <h3 className="fav-title">{recipe.title}</h3>
                    <p className="fav-meta">⏱ {recipe.duration} &nbsp;•&nbsp; 👨‍🍳 {recipe.difficulty}</p>
                    <div className="fav-actions">
                      <button className="btn btn-tried" onClick={() => toggleTried(recipe.id)}>
                        ✓ Sudah Dicoba
                      </button>
                      <button className="btn btn-delete" onClick={() => removeRecipe(recipe.id)}>
                        🗑 Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tried.length > 0 && (
            <div className="favorites-section">
              <h2 className="section-label">Sudah Dicoba</h2>
              {tried.map((recipe) => (
                <div key={recipe.id} className="fav-card fav-card-tried">
                  <img src={recipe.image} alt={recipe.title} className="fav-image fav-image-tried" />
                  <div className="fav-info">
                    <span className="fav-category">{recipe.category}</span>
                    <h3 className="fav-title fav-title-tried">{recipe.title}</h3>
                    <p className="fav-meta">⏱ {recipe.duration} &nbsp;•&nbsp; 👨‍🍳 {recipe.difficulty}</p>
                    <div className="fav-actions">
                      <button className="btn btn-untried" onClick={() => toggleTried(recipe.id)}>
                        ↩ Belum Dicoba
                      </button>
                      <button className="btn btn-delete" onClick={() => removeRecipe(recipe.id)}>
                        🗑 Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Favorites;