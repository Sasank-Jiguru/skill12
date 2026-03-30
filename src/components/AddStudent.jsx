import React, { useState } from "react";
import axios from "axios";

function AddStudent({ refresh }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const add = () => {
    axios.post("http://localhost:8080/students", {
      name, email, course
    }).then(() => {
      refresh();
      setName(""); setEmail(""); setCourse("");
    });
  };

  return (
    <div>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Course" value={course} onChange={e=>setCourse(e.target.value)} />
      <button onClick={add}>Add</button>
    </div>
  );
}

export default AddStudent;