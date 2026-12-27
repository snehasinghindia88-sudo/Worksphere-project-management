
import { useState } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [showForm, setShowForm] = useState(false)

  const [projects, setProjects] = useState([
    { name: 'Website Development', status: 'In Progress' },
    { name: 'Employee Management System', status: 'Planning' }
  ])

  const [tasks, setTasks] = useState([
    { title: 'Design Dashboard', priority: 'High', status: 'Pending' },
    { title: 'Create Login Page', priority: 'Medium', status: 'Pending' }
  ])

  const [members, setMembers] = useState([
    { name: 'Project Admin', email: 'admin@worksphere.com', role: 'Admin' },
    { name: 'Team Manager', email: 'manager@worksphere.com', role: 'Manager' }
  ])

  const [projectName, setProjectName] = useState('')
  const [taskTitle, setTaskTitle] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [memberName, setMemberName] = useState('')
  const [memberEmail, setMemberEmail] = useState('')
  const [memberRole, setMemberRole] = useState('Employee')

  function addProject(e) {
    e.preventDefault()
    if (!projectName.trim()) return
    setProjects([...projects, { name: projectName, status: 'Planning' }])
    setProjectName('')
    setShowForm(false)
  }

  function addTask(e) {
    e.preventDefault()
    if (!taskTitle.trim()) return
    setTasks([...tasks, { title: taskTitle, priority, status: 'Pending' }])
    setTaskTitle('')
    setPriority('Medium')
    setShowForm(false)
  }

  function addMember(e) {
    e.preventDefault()
    if (!memberName.trim() || !memberEmail.trim()) return

    setMembers([...members, {
      name: memberName,
      email: memberEmail,
      role: memberRole
    }])

    setMemberName('')
    setMemberEmail('')
    setMemberRole('Employee')
    setShowForm(false)
  }

  function completeTask(index) {
    setTasks(tasks.map((task, i) =>
      i === index ? { ...task, status: 'Completed' } : task
    ))
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>WorkSphere</h2>
        <nav>
          {['Dashboard', 'My Projects', 'My Tasks', 'Team Members', 'Settings'].map(page => (
            <p
              key={page}
              className={activePage === page ? 'active' : ''}
              onClick={() => {
                setActivePage(page)
                setShowForm(false)
              }}
            >
              {page}
            </p>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>{activePage}</h1>
            <p>Welcome to WorkSphere!</p>
          </div>

          {activePage !== 'Settings' && (
            <button onClick={() => setShowForm(true)}>
              + New {activePage === 'My Tasks' ? 'Task' :
                activePage === 'Team Members' ? 'Member' : 'Project'}
            </button>
          )}
        </header>

        {showForm && activePage === 'Dashboard' || showForm && activePage === 'My Projects' ? (
          <form className="project-card" onSubmit={addProject}>
            <h2>Create New Project</h2>
            <input
              placeholder="Project name"
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              required
            />
            <button type="submit">Create Project</button>
            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        ) : null}

        {showForm && activePage === 'My Tasks' && (
          <form className="project-card" onSubmit={addTask}>
            <h2>Create New Task</h2>
            <input
              placeholder="Task title"
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
              required
            />
            <label>Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button type="submit">Create Task</button>
            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {showForm && activePage === 'Team Members' && (
          <form className="project-card" onSubmit={addMember}>
            <h2>Add Team Member</h2>
            <input
              placeholder="Member name"
              value={memberName}
              onChange={e => setMemberName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Member email"
              value={memberEmail}
              onChange={e => setMemberEmail(e.target.value)}
              required
            />
            <label>Role</label>
            <select value={memberRole} onChange={e => setMemberRole(e.target.value)}>
              <option>Admin</option>
              <option>Manager</option>
              <option>Employee</option>
            </select>
            <button type="submit">Add Member</button>
            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {activePage === 'Dashboard' && (
          <>
            <section className="stats">
              <div className="card"><h3>Total Projects</h3><h2>{projects.length}</h2></div>
              <div className="card"><h3>Active Tasks</h3><h2>{tasks.filter(t => t.status === 'Pending').length}</h2></div>
              <div className="card"><h3>Completed Tasks</h3><h2>{tasks.filter(t => t.status === 'Completed').length}</h2></div>
            </section>
            <section className="projects">
              <h2>Recent Projects</h2>
              {projects.slice(-3).map((project, i) => (
                <div className="project-card" key={i}>
                  <h3>{project.name}</h3><p>Status: {project.status}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {activePage === 'My Projects' && (
          <section className="projects">
            <h2>All Projects ({projects.length})</h2>
            {projects.map((project, i) => (
              <div className="project-card" key={i}>
                <h3>{project.name}</h3><p>Status: {project.status}</p>
              </div>
            ))}
          </section>
        )}

        {activePage === 'My Tasks' && (
          <section className="projects">
            <h2>All Tasks ({tasks.length})</h2>
            {tasks.map((task, i) => (
              <div className="project-card" key={i}>
                <h3>{task.title}</h3>
                <p>Priority: {task.priority}</p>
                <p>Status: {task.status}</p>
                {task.status !== 'Completed' && (
                  <button onClick={() => completeTask(i)}>Mark Completed</button>
                )}
              </div>
            ))}
          </section>
        )}

        {activePage === 'Team Members' && (
          <section className="projects">
            <h2>All Members ({members.length})</h2>
            {members.map((member, i) => (
              <div className="project-card" key={i}>
                <h3>{member.name}</h3>
                <p>Email: {member.email}</p>
                <p>Role: {member.role}</p>
              </div>
            ))}
          </section>
        )}

        {activePage === 'Settings' && (
          <section className="projects">
            <h2>Settings</h2>
            <p>WorkSphere application settings will be available here.</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
