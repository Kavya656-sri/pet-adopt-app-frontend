const Login = () => {
  return (
    <section className="auth">
      <h1>Welcome Back!</h1>
      <p>Sign in to continue your adoption journey</p>

      <form className="auth-form">
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <label className="checkbox">
          <input type="checkbox" /> Login as Admin
        </label>

        <button className="btn orange full">Sign In</button>
      </form>
    </section>
  );
};

export default Login;
