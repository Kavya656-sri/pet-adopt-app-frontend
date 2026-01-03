import pets from "../data/pets";
import PetCard from "../components/PetCard";

const AvailablePets = () => {
  return (
    <section className="pets-page">
      <h1>
        Meet Our <span>Adorable Pets</span>
      </h1>
      <p>
        Browse through our collection of lovable pets looking for their forever
        homes.
      </p>

      {/* Filters UI only */}
      <div className="filters">
        <input type="text" placeholder="Search by name or breed..." />
        <select>
          <option>All Pets</option>
          <option>Dogs</option>
          <option>Cats</option>
        </select>
        <select>
          <option>All Ages</option>
          <option>Puppy/Kitten</option>
          <option>Adult</option>
        </select>
        <button>Reset</button>
      </div>

      <div className="pet-grid">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </section>
  );
};

export default AvailablePets;
