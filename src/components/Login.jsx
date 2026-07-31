import { useState } from "react";

export default function Login() {
  // const [enteredEmail, setEnteredEmail] = useState("");
  // const [enteredPassword, setEnteredPassword] = useState("");

  const [enteredValues, setEnteredValues] = useState({
    email: "",
    password: "",
  });

  const [didEdit, setDidEdit] = useState({
    email: false,
    password: false,
  });
  

  const isInvalidEmail = didEdit.email && !enteredValues.email.includes('@')

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("submitted");
    console.log("enteredEmail", enteredEmail);
    console.log("enteredPassword", enteredPassword);
  };

  const handleInputChange = (identifier, event) => {
    setEnteredValues((prev) => ({
      ...prev,
      [identifier]: event.target.value,
    }));

     setDidEdit((prev) => ({
      ...prev,
      [identifier]: false,
    }));
  };

  const handleInputBlur = (identifier) => {
     setDidEdit((prev) => ({
      ...prev,
      [identifier]: true,
    }));
  }

  // const handleEmailChange = (event) => {
  //   setEnteredEmail(event.target.value);
  // };

  // const handlePasswordChange = (event) => {
  //   setEnteredEmail(event.target.value);
  // };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            onBlur={() => handleInputBlur("email")}
            onChange={(e) => handleInputChange("email", e)}
            value={enteredValues.email}
          />
          <div className="control-error">{isInvalidEmail && <p>Please enter a valid email address</p>}</div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            onChange={(e) => handleInputChange("password", e)}
            value={enteredValues.password}
          />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
