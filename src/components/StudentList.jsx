import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./AddStudent";

function StudentList() {
  const [data, setData] = useState([]);

  const load = () => {
    axios.get("http://localhost:8080/students")
      .then(res => setData(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const del = (id) => {
    axios.delete(`http://localhost:8080/students/${id}`)
      .then(load);
  };

  return (
    <div>
      <h2>Students</h2>

      <AddStudent refresh={load} />

      {data.map(s => (
        <div key={s.id}>
          {s.name} - {s.email} - {s.course}
          <button onClick={()=>del(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;