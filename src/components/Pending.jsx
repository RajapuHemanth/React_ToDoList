import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Pending.css";

function Pending() {
  const [todos, setTodos] = useState([]);
  let user = JSON.parse(localStorage.getItem("user_details"));

  useEffect(() => {
    const getPendingTodos = async () => {
      try {
        let getTodos = await fetch(
          `http://localhost:3001/todos?is_Completed=${false}&user_id=${user.id}`
        );
        let jsondata = await getTodos.json();
        setTodos(jsondata);
      } catch (error) {
        console.log(error);
      }
    };
    getPendingTodos();
  }, [user.id]);

  return (
    <div className="pending-page">
      <Navbar />
      <div className="pending-container">
        {todos.length === 0 ? (
          <h1>No Pending Todos</h1>
        ) : (
          todos.map((item) => (
            <div key={item.id} className="pending-item">
              <h1>{item.todo}</h1>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Pending;
