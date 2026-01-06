import { useState } from "react";

const AddTasks = ({ addTask }) => {
  const [value, setValue] = useState("");

  const handleSubmite = (e) => {
    e.preventDefault();
    if (!value) return;
    addTask(value);
    setValue("");
  };

  return (
    <div>
      <form onSubmit={handleSubmite}>
        <input
          type="text"
          placeholder="qual a tarefa"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button style={{ marginLeft: "5px", padding: "5px" }}>Adicionar</button>
      </form>
    </div>
  );
};

export default AddTasks;
