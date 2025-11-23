const Signup = () => {
  return (
    <div className="auth-box">
      <h2>Sign Up</h2>
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button className="btn-primary">Create Account</button>
    </div>
  );
};

export default Signup;
