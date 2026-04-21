import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Add task
  function handleAdd(e) {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    setTasks([...tasks, inputValue]);
    setInputValue("");
  }

  // Edit task
  function handleEdit(index) {
    const newValue = prompt("Enter updated task:");
    if (newValue && newValue.trim() !== "") {
      const newTasks = [...tasks];
      newTasks[index] = newValue;
      setTasks(newTasks);
    }
  }

  // Delete task
  function handleDelete(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  return (
    <div>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Add task"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button>Add</button>
      </form>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}{" "}
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
