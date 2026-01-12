import React, { useState } from "react";
import '../styles/task-form.css';
import { v4 as uuidv4 } from 'uuid';

function TaskForm({ handleCreate }) {
    const [text, setText] = useState('');

    const handleChange = (e) => setText(e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!text.trim()) return;

        const task = {
            id: uuidv4(),
            text: text.trim(),
            done: false,
        }
        handleCreate(task);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="task-form-container"
        >
            <input
                type="text"
                className="task-input"
                onChange={handleChange}
                placeholder="Enter a task"
                name="text"
            />
            <button
                type="submit"
                className="task-button"
            >Add Task</button>
        </form>
    );
}

export default TaskForm;
