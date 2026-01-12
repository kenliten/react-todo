import React from 'react';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import '../styles/task.css';

function Task({ text, done = false, id, handleComplete, handleDelete }) {
    return (
        <div className={'task-container' + (done ? ' done' : '')}>
            <div
                className='task-text'
                onClick={() => handleComplete(id)}
            >{text}</div>
            <div className='task-icon-container'>
                <AiOutlineCloseCircle className='task-icon' onClick={() => handleDelete(id)} />
            </div>
        </div>
    );
}

export default Task;
