import React, { useState, useEffect } from 'react';
import TaskModal from '../component/TaskModal';
import * as taskService from '../services/TaskService';

const STATUS_OPTIONS = ['To Do', 'Doing', 'Done'];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

 const loadTasks = async () => {
  try {
    const tasksArray = await taskService.getTasks();
    console.log('tasks response:', tasksArray); // should be an array
    setTasks(tasksArray || []);
  } catch (error) {
    console.error('Failed to fetch tasks:', error);
  }
};


  const handleAddTask = async (task) => {
    await taskService.addTask(task);
    loadTasks();
  };

  const handleStatusChange = async (id, status) => {
    try {
      await taskService.updateStatus(id, status);
      loadTasks();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h1>Task Tracker</h1>
      <button className="btn btn-success mb-3" onClick={() => setShowModal(true)}>
        Add Task
      </button>

      <ul className="list-group">
        {tasks.map(task => (
          <li key={task._id} className="list-group-item">
            <strong>{task.title}</strong>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>
            <p>Created At: {new Date(task.createdAt).toLocaleString()}</p>

            <select
              value={task.status}
              onChange={(e) => handleStatusChange(task._id, e.target.value)}
            >
              {STATUS_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </li>
        ))}
      </ul>

      {showModal && (
        <TaskModal
          show={showModal}
          onClose={() => setShowModal(false)}
          onAdd={handleAddTask}
        />
      )}
    </div>
  );
}
