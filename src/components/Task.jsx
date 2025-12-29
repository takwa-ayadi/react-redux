import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, updateTask } from '../redux/tasksSlice';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleUpdate = () => {
    dispatch(updateTask({ id: task.id, description: newDesc }));
    setEditMode(false);
  };

  return (
    <div style={{ margin: '10px 0' }}>
      {editMode ? (
        <>
          <input value={newDesc} onChange={e => setNewDesc(e.target.value)} />
          <button onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
            {task.description}
          </span>
          <button onClick={() => setEditMode(true)}>Edit</button>
          <button onClick={() => dispatch(toggleTask(task.id))}>
            {task.isDone ? 'Undo' : 'Done'}
          </button>
        </>
      )}
    </div>
  );
};

export default Task;
