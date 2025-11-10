import { useState } from "react";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Selamat datang, ${user}!`);
  };

  return (
    <div>
      <h1>Login ke Kopi Mantap</h1>
      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
        <div>
          <label>Username:</label><br />
          <input 
            type="text" 
            value={user} 
            onChange={(e) => setUser(e.target.value)} 
            required 
          />
        </div>
        <div style={{ marginTop: "10px" }}>
          <label>Password:</label><br />
          <input 
            type="password" 
            value={pass} 
            onChange={(e) => setPass(e.target.value)} 
            required 
          />
        </div>
        <button type="submit" style={{ marginTop: "15px" }}>Login</button>
      </form>
    </div>
  );
}
