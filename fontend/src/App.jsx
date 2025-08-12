import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TasksPage from './pages/TasksPage';

function App() {
  return (
    <Router>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
        <Link to="/tasks" style={{ marginRight: 15 }}>Tasks</Link>
      </nav>

      <Routes>
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="*" element={<div style={{ padding: 20 }}>Welcome! Choose a page above.</div>} />
      </Routes>
    </Router>
  );
}

export default App;