"use client";

import { useState } from "react";

const projects = [
  { name: "Website Redesign", category: "Design", progress: 75, color: "#8b5cf6" },
  { name: "Mobile Application", category: "Development", progress: 45, color: "#06b6d4" },
  { name: "Marketing Campaign", category: "Marketing", progress: 90, color: "#10b981" },
  { name: "Customer Dashboard", category: "Development", progress: 30, color: "#f59e0b" },
];

export default function Home() {
  const [tasks, setTasks] = useState([
    { title: "Create landing page design", done: true },
    { title: "Fix mobile navigation", done: false },
    { title: "Prepare marketing report", done: false },
    { title: "Review dashboard layout", done: true },
  ]);

  const [newTask, setNewTask] = useState("");

  function addTask() {
    if (!newTask.trim()) return;
    setTasks([...tasks, { title: newTask, done: false }]);
    setNewTask("");
  }

  return (
    <main className="app">
      <aside className="sidebar">
        <h2 className="brand">✦ TeamFlow</h2>
        <p className="menu-label">WORKSPACE</p>

        {["Overview", "Projects", "My Tasks", "Team", "Analytics", "Settings"].map(item => (
          <button className="nav-item" key={item}>
            {item}
          </button>
        ))}

        <div className="user">
          <div className="avatar">SB</div>
          <div>
            <strong>Shubham Bhorade</strong>
            <small>Workspace Owner</small>
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div>
            <p className="muted">Workspace / Overview</p>
            <h1>Overview</h1>
          </div>
          <div className="avatar">SB</div>
        </header>

        <section className="welcome">
          <div>
            <p>YOUR WORKSPACE</p>
            <h2>Welcome back, Shubham 👋</h2>
            <span>Here's what's happening with your projects today.</span>
          </div>
        </section>

        <section className="stats-grid">
          <Stat title="Total Projects" value="12" />
          <Stat title="Active Tasks" value={String(tasks.filter(t => !t.done).length)} />
          <Stat title="Completed" value="28" />
          <Stat title="Team Members" value="08" />
        </section>

        <div className="section-heading">
          <h2>Recent Projects</h2>
          <span>View all →</span>
        </div>

        <section className="projects-grid">
          {projects.map(project => (
            <article className="project-card" key={project.name}>
              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <div className="progress-info">
                <span>Progress</span>
                <strong>{project.progress}%</strong>
              </div>
              <div className="progress-track">
                <div style={{ width: `${project.progress}%`, background: project.color }} />
              </div>
            </article>
          ))}
        </section>

        <div className="section-heading">
          <h2>My Tasks</h2>
          <span>{tasks.filter(t => !t.done).length} Pending</span>
        </div>

        <div className="add-task">
          <input
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            placeholder="Enter a new task..."
          />
          <button onClick={addTask}>+ Add Task</button>
        </div>

        <section className="tasks-list">
          {tasks.map((task, index) => (
            <label className="task-row" key={index}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => setTasks(tasks.map((t, i) =>
                  i === index ? { ...t, done: !t.done } : t
                ))}
              />
              <span className={task.done ? "completed-task" : ""}>
                {task.title}
              </span>
            </label>
          ))}
        </section>

        <footer>© 2026 TeamFlow. Built for better teamwork.</footer>
      </section>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <article className="stat-card">
      <p>{title}</p>
      <h2>{value}</h2>
      <small>Workspace overview</small>
    </article>
  );
}
