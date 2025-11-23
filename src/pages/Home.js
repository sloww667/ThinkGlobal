import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <h1 className="hero-title">
        Learn Without Limits, <span>Think Global</span>
      </h1>

      <p className="hero-subtitle">
        A comprehensive learning management system with role-based access,
        course management, community forums, and verified certificates.
        Transform your learning experience today.
      </p>

      <div className="hero-buttons">
        <button 
          className="btn-primary" 
          onClick={() => navigate("/signup")}
        >
          ⚡ Start Learning Free
        </button>

        <button 
          className="btn-outline" 
          onClick={() => navigate("/courses")}
        >
          Explore Courses
        </button>
      </div>
    </div>
  );
};

export default Home;
