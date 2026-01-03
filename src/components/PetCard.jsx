import { Link } from "react-router-dom";

const PetCard = ({ pet }) => {
  return (
    <div className="pet-card">
      <img src={pet.image} alt={pet.name} />
      <span className="pet-type">{pet.type}</span>

      <div className="pet-info">
        <h3>{pet.name}</h3>
        <p>{pet.breed}</p>
        <p>📅 {pet.age}</p>
        <p>📍 {pet.location}</p>

        {/* 👇 THIS IS WHERE IT GOES */}
        <Link to={`/pets/${pet.id}`} className="btn orange full">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PetCard;
