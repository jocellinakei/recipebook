import { useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound">
      <h1 className="notfound-code">404</h1>
      <p className="notfound-title">Halaman Tidak Ditemukan</p>
      <p className="notfound-sub">
        Halaman yang kamu cari tidak ada atau sudah dipindahkan.
      </p>
      <button className="notfound-btn" onClick={() => navigate("/")}>
        ← Kembali ke Home
      </button>
    </div>
  );
}

export default NotFound;