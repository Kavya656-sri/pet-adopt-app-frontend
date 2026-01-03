import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="badge">❤️ Over 10,000 pets found homes</span>

        <h1>
          Find Your <br /> Forever Friend 🐾
        </h1>

        <p>
          Every pet deserves a loving home. Browse adorable dogs and cats
          waiting to meet you and start your journey to unconditional love.
        </p>

        <div className="hero-buttons">
          <Link to="/pets" className="btn green">
            View Pets
          </Link>
          <Link to="/adoption" className="btn orange">
            Start Adopting
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
