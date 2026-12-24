import React, { useState } from "react";

export default function Form() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const validateEmail = (email) => {
    let regEmail = /^[a-zA-Z0-9]+@gmail\.[A-Za-z]+$/;
    if (!regEmail.test(email)) return false;
    return true;
  };

  const containsNumber = (str) => {
    return /\d/.test(str);
  };

  const validatePassword = (password) => {
    const pass = String(password);
    const first = pass[0];

    if (pass.length === 0) {
      return "Password required";
    } else if (!pass.includes("_")) {
      return "At least in a place should have underscore _";
    } else if (!containsNumber(pass)) {
      return "There must be at least one digit somewhere";
    } else if (first !== first.toUpperCase()) {
      return "First character must be Uppercase";
    }
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailCheck = validateEmail(email);
    if (!emailCheck) {
      alert("Email is not valid");
      return;
    }

    const passCheckResult = validatePassword(password);
    if (passCheckResult !== "") {
      alert(passCheckResult);
      return;
    }

    alert(`Your data email : ${email}  pass : ${password}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Register</h1>

      <section>
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
      </section>

      <section>
        <label>Password</label>

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
      </section>
      <section>
        <button type="submit">Submit</button>
      </section>
    </form>
  );
}
