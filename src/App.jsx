import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Not Started");

  const [filters, setFilters] = useState({
    "Not Started": true,
    "In Progress": true,
    Completed: true,
  });

  const addTask = () => {
    if (!title) return alert("Task name required");

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title,
        desc,
        dueDate,
        status,
      },
    ]);

    setTitle("");
    setDesc("");
    setDueDate("");
    setStatus("Not Started");
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter(
    (task) => filters[task.status]
  );

  return (
    <div className="container">
      <h1>Todo List</h1>

      <div className="card">
        <h2>Add New Task</h2>

        <input
          type="text"
          placeholder="Task Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <div className="row">
          <label>Due Date:</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="radiogroup">
          {["Not Started", "In Progress", "Completed"].map((s) => (
            <label key={s}>
              <input
                type="radio"
                name="status"
                checked={status === s}
                onChange={() => setStatus(s)}
              />
              {s}
            </label>
          ))}
        </div>

        <button onClick={addTask}>Add Task</button>
      </div>

      <h2>Filter Tasks</h2>
      <div className="filtergroup">
        {Object.keys(filters).map((key) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={filters[key]}
              onChange={() =>
                setFilters({
                  ...filters,
                  [key]: !filters[key],
                })
              }
            />
            {key}
          </label>
        ))}
      </div>

      <div className="tasklist">
        {filteredTasks.map((task) => (
          <div className="task" key={task.id}>
            <div>
              <h3>{task.title}</h3>
              <p>{task.desc}</p>
              <small>
                Status: {task.status} | Due: {task.dueDate || "N/A"}
              </small>
            </div>

            <button
              className="deletebutton"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;