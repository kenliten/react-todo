import React, { useState } from "react";
import '../styles/todo-list.css';
import TaskForm from "./TaskForm";
import Task from "./Task";

function TodoList({}) {
    const [taskList, setTaskList] = useState([]);

    const addTask = (task) => setTaskList([...taskList, task]);

    const deleteTask = (id) => setTaskList(taskList.filter(t => t.id !== id));

    const toggleDone = (id) => setTaskList(taskList.map(t => t.id === id ? { ...t, done: !t.done } : t));

    return (
        <div>
            <TaskForm handleCreate={addTask} />
            <div className="todo-list-container">
                {
                    taskList.map((task) =>
                        <Task
                            key={task.id}
                            id={task.id}
                            text={task.text}
                            done={task.done}
                            handleComplete={toggleDone}
                            handleDelete={deleteTask}
                        />
                    )
                }
            </div>
        </div>
    );
}

export default TodoList;
