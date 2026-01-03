import { Link } from "react-router-dom";
import Hero from "../components/Hero";

const Home = () => {
  return (
    <>
      <Hero />

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Pets Available</p>
        </div>
        <div className="stat-card">
          <h2>10k+</h2>
          <p>Happy Adoptions</p>
        </div>
        <div className="stat-card">
          <h2>50+</h2>
          <p>Partner Shelters</p>
        </div>
      </section>
    </>
  );
};

export default Home;
