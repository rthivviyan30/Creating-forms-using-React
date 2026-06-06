import React, { useState } from "react";
import ReactDOM from "react-dom";


function App() {

  function handleClick(event) {
    console.log(event.target.value)
  }

  const [inputValue, setInputValue] = useState('');

  const handleChange = (event) => {
    setInputValue(event.target.value);
  }

  const [myBio, setMyBio] = useState('');

  const [role, setRole] = useState('');

  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(inputValue);
    setMessage(`Thank you, ${inputValue}. Your form has been submitted.`);
  }


  return (
    <div>
      <form onSubmit={handleSubmit}>

        <label>Enter your Name: </label>
        <br />
        <input type='text' value={inputValue} onChange={handleChange} />
        <br /><br />

        <label>Enter your Message: </label>
        <br />
        <textarea value={myBio} onChange={(e) => setMyBio(e.target.value)} placeholder="Enter your message here..." />
        <br /><br />

        <label>Select your Role: </label>
        <br />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
          <option value="Manager">Manager</option>
        </select>
        <br /><br />
        <button type="submit" onClick={handleSubmit}>Submit</button>
        <p>{message}</p>
      </form>

      <p>Name: {inputValue}</p>
      <p>Message: {myBio}</p>
      <p>Role: {role}</p>

    </div>
  );
}

export default App;
