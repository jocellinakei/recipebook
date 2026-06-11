import "./About.css";

function About() {
  return (
    <div className="about">
      <div className="about-header">
        <h1 className="about-title">About RecipeBook</h1>
        <p className="about-sub">Aplikasi Resep Masakan Indonesia</p>
      </div>

      <div className="about-card">
        <p className="about-desc">
          RecipeBook adalah aplikasi web untuk menemukan, menyimpan, dan melacak
          resep masakan Indonesia favorit kamu. Simpan resep yang ingin dicoba
          dan tandai yang sudah berhasil dibuat!
        </p>
      </div>

      <div className="about-grid">
        <div className="about-item">
          <span className="about-icon">⚛️</span>
          <h3>React</h3>
          <p>Dibangun dengan React + Vite untuk performa optimal</p>
        </div>
        <div className="about-item">
          <span className="about-icon">🔀</span>
          <h3>React Router</h3>
          <p>Navigasi antar halaman dengan React Router v6</p>
        </div>
        <div className="about-item">
          <span className="about-icon">🗃️</span>
          <h3>State Management</h3>
          <p>useContext + useReducer untuk global state</p>
        </div>
        <div className="about-item">
          <span className="about-icon">🍳</span>
          <h3>Fitur</h3>
          <p>Browse resep, simpan favorit, tandai sudah dicoba</p>
        </div>
      </div>
    </div>
  );
}

export default About;