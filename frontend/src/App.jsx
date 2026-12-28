
import { useEffect, useState } from 'react'
import { apiRequest } from './api'
import './App.css'

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('worksphere_user')) 
    } catch {
      return null
    }
  })

  const [token, setToken] = useState(() => localStorage.getItem('worksphere_token'))
  const [activePage, setActivePage] = useState('Dashboard')
  const [authMode, setAuthMode] = useState('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [members, setMembers] = useState([])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [taskTitle, setTaskTitle] = useState('')
  const [taskProject, setTaskProject] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [memberName, setMemberName] = useState('')
  const [memberEmail, setMemberEmail] = useState('')
  const [memberRole, setMemberRole] = useState('Developer')
  const [memberDepartment, setMemberDepartment] = useState('Engineering')

  async function loadData(currentToken = token) {
    const [projectData, taskData, memberData] = await Promise.all([
      apiRequest('/api/projects', 'GET', null, currentToken),
      apiRequest('/api/tasks', 'GET', null, currentToken),
      apiRequest('/api/team', 'GET', null, currentToken)
    ])

    setProjects(Array.isArray(projectData) ? projectData : [])
    setTasks(Array.isArray(taskData) ? taskData : [])
    setMembers(Array.isArray(memberData) ? memberData : [])
  }

  useEffect(() => {
    if (!token) return

    loadData().catch(err => setError(err.message))
  }, [])

  async function handleAuth(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const path = authMode === 'login'
        ? '/api/auth/login'
        : '/api/auth/register'

      const body = authMode === 'login'
        ? { email, password }
        : { name, email, password }

      const result = await apiRequest(path, 'POST', body)

      localStorage.setItem('worksphere_token', result.token)
      localStorage.setItem('worksphere_user', JSON.stringify(result))

      setToken(result.token)
      setUser(result)
      setSuccess('Login successful!')

      await loadData(result.token)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('worksphere_token')
    localStorage.removeItem('worksphere_user')
    setToken(null)
    setUser(null)
    setProjects([])
    setTasks([])
    setMembers([])
    setActivePage('Dashboard')
    setError('')
    setSuccess('')
  }

  async function addProject(e) {
    e.preventDefault()
    setError('')

    try {
      await apiRequest('/api/projects', 'POST', {
        projectName,
        description: projectDescription,
        status: 'PLANNING',
        ownerId: user.userId
      }, token)

      setProjectName('')
      setProjectDescription('')
      setShowForm(false)
      setSuccess('Project created successfully!')
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  async function addTask(e) {
    e.preventDefault()
    setError('')

    try {
      await apiRequest('/api/tasks', 'POST', {
        title: taskTitle,
        status: 'TODO',
        priority,
        projectId: Number(taskProject)
      }, token)

      setTaskTitle('')
      setTaskProject('')
      setPriority('MEDIUM')
      setShowForm(false)
      setSuccess('Task created successfully!')
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  async function completeTask(task) {
    setError('')

    try {
      await apiRequest(`/api/tasks/${task.taskId}`, 'PUT', {
        title: task.title,
        description: task.description,
        status: 'COMPLETED',
        priority: task.priority,
        dueDate: task.dueDate,
        projectId: task.projectId,
        assignedTo: task.assignedTo
      }, token)

      setSuccess('Task completed!')
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  async function addMember(e) {
    e.preventDefault()
    setError('')

    try {
      await apiRequest('/api/team', 'POST', {
        name: memberName,
        email: memberEmail,
        role: memberRole,
        department: memberDepartment
      }, token)

      setMemberName('')
      setMemberEmail('')
      setShowForm(false)
      setSuccess('Team member added!')
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  if (!token || !user) {
    return (
      <main className="main-content">
        <section className="project-card">
          <h1>WorkSphere</h1>
          <h2>{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <form onSubmit={handleAuth}>
            {authMode === 'register' && (
              <input
                placeholder="Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password (minimum 8 characters)"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={8}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Please wait...' :
                authMode === 'login' ? 'Login' : 'Register'}
            </button>
          </form>

          <p>
            {authMode === 'login'
              ? "Don't have an account?"
              : 'Already have an account?'}
            <button
              type="button"
              onClick={() => {
                setAuthMode(authMode === 'login' ? 'register' : 'login')
                setError('')
              }}
            >
              {authMode === 'login' ? 'Register' : 'Login'}
            </button>
          </p>
        </section>
      </main>
    )
  }

  const activeTasks = tasks.filter(t => t.status !== 'COMPLETED')
  const completedTasks = tasks.filter(t => t.status === 'COMPLETED')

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
                setError('')
                setSuccess('')
              }}
            >
              {page}
            </p>
          ))}
        </nav>
        <button onClick={logout}>Logout</button>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>{activePage}</h1>
            <p>Welcome, {user.name}!</p>
          </div>

          {activePage !== 'Settings' && (
            <button onClick={() => {
              setShowForm(true)
              setError('')
              setSuccess('')
            }}>
              + New {activePage === 'My Tasks' ? 'Task' :
                activePage === 'Team Members' ? 'Member' : 'Project'}
            </button>
          )}
        </header>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        {showForm && (activePage === 'Dashboard' || activePage === 'My Projects') && (
          <form className="project-card" onSubmit={addProject}>
            <h2>Create New Project</h2>
            <input
              placeholder="Project name"
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              required
            />
            <textarea
              placeholder="Project description"
              value={projectDescription}
              onChange={e => setProjectDescription(e.target.value)}
            />
            <button type="submit">Create Project</button>
            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {showForm && activePage === 'My Tasks' && (
          <form className="project-card" onSubmit={addTask}>
            <h2>Create New Task</h2>
            <input
              placeholder="Task title"
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
              required
            />

            <label>Project</label>
            <select
              value={taskProject}
              onChange={e => setTaskProject(e.target.value)}
              required
            >
              <option value="">Select Project</option>
              {projects.map(p => (
                <option key={p.projectId} value={p.projectId}>
                  {p.projectName}
                </option>
              ))}
            </select>

            <label>Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)}>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>

            <button type="submit" disabled={projects.length === 0}>
              Create Task
            </button>
            {projects.length === 0 && <p>Create a project first.</p>}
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
              <option>Developer</option>
              <option>Designer</option>
              <option>Manager</option>
              <option>Tester</option>
            </select>
            <label>Department</label>
            <input
              value={memberDepartment}
              onChange={e => setMemberDepartment(e.target.value)}
              required
            />
            <button type="submit">Add Member</button>
            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {activePage === 'Dashboard' && (
          <>
            <section className="stats">
              <div className="card">
                <h3>Total Projects</h3>
                <h2>{projects.length}</h2>
              </div>
              <div className="card">
                <h3>Active Tasks</h3>
                <h2>{activeTasks.length}</h2>
              </div>
              <div className="card">
                <h3>Completed Tasks</h3>
                <h2>{completedTasks.length}</h2>
              </div>
            </section>

            <section className="projects">
              <h2>Recent Projects</h2>
              {projects.slice(-3).map(project => (
                <div className="project-card" key={project.projectId}>
                  <h3>{project.projectName}</h3>
                  <p>Status: {project.status}</p>
                  <p>Owner ID: {project.ownerId ?? 'Not assigned'}</p>
                </div>
              ))}
              {projects.length === 0 && <p>No projects available.</p>}
            </section>
          </>
        )}

        {activePage === 'My Projects' && (
          <section className="projects">
            <h2>All Projects ({projects.length})</h2>
            {projects.map(project => (
              <div className="project-card" key={project.projectId}>
                <h3>{project.projectName}</h3>
                <p>{project.description}</p>
                <p>Status: {project.status}</p>
                <p>Owner ID: {project.ownerId ?? 'Not assigned'}</p>
              </div>
            ))}
            {projects.length === 0 && <p>No projects available.</p>}
          </section>
        )}

        {activePage === 'My Tasks' && (
          <section className="projects">
            <h2>All Tasks ({tasks.length})</h2>
            {tasks.map(task => (
              <div className="project-card" key={task.taskId}>
                <h3>{task.title}</h3>
                <p>Priority: {task.priority}</p>
                <p>Status: {task.status}</p>
                <p>Project ID: {task.projectId}</p>
                {task.status !== 'COMPLETED' && (
                  <button onClick={() => completeTask(task)}>
                    Mark Completed
                  </button>
                )}
              </div>
            ))}
            {tasks.length === 0 && <p>No tasks available.</p>}
          </section>
        )}

        {activePage === 'Team Members' && (
          <section className="projects">
            <h2>All Members ({members.length})</h2>
            {members.map(member => (
              <div className="project-card" key={member.memberId}>
                <h3>{member.name}</h3>
                <p>Email: {member.email}</p>
                <p>Role: {member.role}</p>
                <p>Department: {member.department}</p>
              </div>
            ))}
            {members.length === 0 && <p>No team members available.</p>}
          </section>
        )}

        {activePage === 'Settings' && (
          <section className="projects">
            <h2>Account Settings</h2>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
            <button onClick={logout}>Logout</button>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
