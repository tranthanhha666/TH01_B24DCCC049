import React, { useState } from 'react';

function ToDoApp() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");

    const addTask = () => {
        if (input.trim()) {
            setTasks([...tasks, input]);
            setInput("");
            }
        };

    const deleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    return (
        <div>
        <input value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={addTask}>Thêm</button>
        <ul>
            {tasks.map((task, i) => (
            <li key={i}>
                {task} <button onClick={() => deleteTask(i)}>Xóa</button>
            </li>
            ))}
        </ul>
        </div>
    );
}

export default ToDoApp;
