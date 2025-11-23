import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login("user");
    navigate("/dashboard");
  };

  return (
    <div className="auth-page d-flex justify-content-center align-items-center vh-100">
      <div className="auth-card p-5 rounded-4 shadow-lg bg-white bg-opacity-75">
        <h2 className="fw-bold mb-4 text-center">Login</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" className="form-control mb-3" placeholder="Email" required />
          <input type="password" className="form-control mb-3" placeholder="Password" required />
          <button type="submit" className="btn btn-primary w-100 rounded-pill">Login</button>
        </form>
        <p className="mt-3 text-center">
          Belum punya akun? <a href="/register">Daftar</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
