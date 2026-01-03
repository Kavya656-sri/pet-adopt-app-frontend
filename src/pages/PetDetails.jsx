import { useParams, Link } from "react-router-dom";
import pets from "../data/pets";

const PetDetails = () => {
  const { id } = useParams();
  const pet = pets.find((p) => p.id === parseInt(id));

  if (!pet) {
    return <h2 style={{ padding: "40px" }}>Pet not found</h2>;
  }

  return (
    <section className="pet-details">
      <div className="details-card">
        <img
          src={pet.image}
          alt={pet.name}
          style={{ width: "100%", borderRadius: "16px", marginBottom: "20px" }}
        />

        <h1>{pet.name}</h1>
        <p><strong>Breed:</strong> {pet.breed}</p>
        <p><strong>Age:</strong> {pet.age}</p>
        <p><strong>Gender:</strong> {pet.gender}</p>
        <p><strong>Location:</strong> {pet.location}</p>

        <Link to="/adoption" className="btn orange" style={{ display: "inline-block", marginTop: "20px" }}>
          Adopt Me 🐾
        </Link>
      </div>
    </section>
  );
};

export default PetDetails;
