import { useState, useEffect, useMemo } from "react";
import "./App.css";
import AddTasks from "./components/AddTasks";
import ResetTasks from "./components/ResetTasks";

function App() {
  const [tasks, setTask] = useState([]);

  useEffect(() => {
    const saveTasks = localStorage.getItem("tasks");
    if (!saveTasks) {
      setTask(JSON.parse(saveTasks));
    }
  }, []);

  useMemo(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    setTask([...tasks, newTask]);
  };

  const resetTasks = () => {
    const confirmReset = window.confirm(
      "Tem certeza que quer resetar os dados"
    );
    if (confirmReset) {
      setTask([]);
      localStorage.removeItem("tasks");
    }
  };

  return (
    <div className="general-container">
      <div className="container">
        <h1>Minha lista</h1>
        <div className="container-tasks">
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
        </div>
        <div className="addTask">
          <AddTasks addTask={addTask} />
          <ResetTasks resetTasks={resetTasks} />
        </div>
      </div>
    </div>
  );
}

export default App;
