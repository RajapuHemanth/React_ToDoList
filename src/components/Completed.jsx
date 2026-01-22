import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Completed.css";

function Completed() {
  const [todos, setTodos] = useState([]);
  let user = JSON.parse(localStorage.getItem("user_details"));
  useEffect(() => {
    const getCompletedTodos = async () => {
      try {
        let getTodos = await fetch(
          `http://localhost:3001/todos?user_id=${user.id}`
        );
        let jsondata = await getTodos.json();
        const completedTodos = jsondata.filter(todo => todo.is_Completed === true);
        setTodos(completedTodos);
      } catch (error) {
        console.log(error);
      }
    };
    getCompletedTodos();
  }, [user.id]);
  
  return (
    <div className="completed-page">
      <Navbar />
      <div className="completed-container">
        {todos.length === 0 ? (
          <h1>No Completed Todos</h1>
        ) : (
          todos.map((item) => (
            <div key={item.id} className="completed-item">
              <h1>{item.todo}</h1>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Completed;