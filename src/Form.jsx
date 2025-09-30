import React, { useState } from 'react';

const Form = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contact:"",
    address:"",
    image:"",
    pancard:"",
    addharcard:""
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
      name: "",
      email: "",
      password: "",
      contact:"",
      address:"",
      image:"",
      pancard:"",
      addharcard:""

    });
  };

  const storage = JSON.parse(localStorage.getItem("form") || "{}");
  const { name, email, password,contact,address,image,pancard,addharcard } = storage;

  return (
    <div >
      <form onSubmit={submitForm}>
        <label htmlFor='name'>Name: </label>
        <input id='name' name='name' value={form.name} type='text' onChange={handleChange} /><br /><br />

        <label htmlFor='email'>Email: </label>
        <input id='email' name='email' value={form.email} type='text' onChange={handleChange} /><br /><br />

        <label htmlFor='password'>Password: </label>
        <input id='password' name='password' value={form.password} type='text' onChange={handleChange} /><br /><br />

        <label htmlFor='contact'>Contact: </label>
        <input id='contact' name='contact' value={form.contact} type='text' onChange={handleChange} /><br /><br />

        <label htmlFor='address'>Address: </label>
        <input id='address' name='address' value={form.address} type='text' onChange={handleChange} /><br /><br />

        <label htmlFor='image'>Image: </label>
        <input id='image' name='image' value={form.image} type='file' onChange={handleChange} /><br /><br />

        <label htmlFor='pancard'>Pancard: </label>
        <input id='pancard' name='pancard' value={form.pancard} type='file' onChange={handleChange} /><br /><br />

        <label htmlFor='addharcard'>Addharcard: </label>
        <input id='addharcard' name='addharcard' value={form.addharcard} type='file' onChange={handleChange} /><br /><br />

        <button type='submit'>Save</button>
      </form>
      <h1>{name}</h1>
      <h2>{email}</h2>
      <h3>{password}</h3>
       <h4>{contact}</h4>
        <h4>{address}</h4>
        <h4>{image}</h4>
        <h4>{pancard}</h4>
        <h4>{addharcard}</h4>
    </div>
  );
};

export default Form;
