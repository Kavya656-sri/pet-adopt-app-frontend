const Register = () => {
  return (
    <section className="auth">
      <h1>Join PetAdopt</h1>
      <p>Create an account to start your adoption journey</p>

      <form className="auth-form">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <select>
          <option>Pet Adopter</option>
          <option>Admin</option>
        </select>

        <button className="btn orange full">Create Account</button>
      </form>
    </section>
  );
};

export default Register;
