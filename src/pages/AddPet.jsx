const AddPet = () => {
  return (
    <section className="add-pet">
      <h1>➕ Add New Pet</h1>
      <p>Add a new pet to the adoption database</p>

      <form className="add-pet-form">
        <input type="text" placeholder="Pet Name" />
        <select>
          <option>Select Type</option>
          <option>Dog</option>
          <option>Cat</option>
        </select>
        <input type="text" placeholder="Breed" />
        <input type="text" placeholder="Age" />
        <select>
          <option>Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
        <input type="text" placeholder="Location" />
        <input type="text" placeholder="Image URL" />
        <textarea placeholder="Description"></textarea>

        <button className="btn orange">Add Pet</button>
        <button type="reset" className="btn outline">Reset</button>
      </form>
    </section>
  );
};

export default AddPet;
