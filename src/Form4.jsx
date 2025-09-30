import React, { useState } from 'react';

const Form4 = () => {
  const [form, setForm] = useState({
    email: "",
    otp:"",
    password: ""
    
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const submitForm = (e) => {
    e.preventDefault();
    console.log("Form is submitted");
    alert("form is submitted");
    localStorage.setItem("form", JSON.stringify(form));
    setForm({
  
      email: "",
      otp:"",
      password: ""

    });
  };

  const storage = JSON.parse(localStorage.getItem("form") || "{}");
  const { email, otp,password} = storage;

  return (
    <div>
      <form onSubmit={submitForm}>
       

        <label htmlFor='email'>Email: </label>
        <input id='email' name='email' value={form.email} type='text' onChange={handleChange} /><br /><br />

         <label htmlFor='otp'>Otp: </label>
        <input id='otp' name='otp' value={form.otp} type='text' onChange={handleChange} /><br /><br />

        <label htmlFor='password'>Password: </label>
        <input id='password' name='password' value={form.password} type='text' onChange={handleChange} /><br /><br />

       

        <button type='submit'>Save</button>
      </form>
 
      <h2>{email}</h2>
      <h2>{otp}</h2>
      <h3>{password}</h3>
    </div>
  );
};

export default Form4;
