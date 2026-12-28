
import { useEffect, useState } from 'react'
import { apiRequest } from './api'
import './App.css'

const pageIcons = {
  Dashboard: '🏠',
  'My Projects': '📁',
  'My Tasks': '⚡',
  'Team Members': '👥',
  Settings: '⚙️'
}

const statusIcons = {
  PLANNING: '📝',
  IN_PROGRESS: '🚀',
  COMPLETED: '🏆',
  TODO: '⏳',
  HIGH: '🔥',
  MEDIUM: '⭐',
  LOW: '🌱'
}
const getBadgeClass = (value) => {
  switch (value) {
    case 'HIGH':
      return 'badge-high'
    case 'MEDIUM':
      return 'badge-medium'
    case 'LOW':
      return 'badge-low'
    case 'COMPLETED':
      return 'badge-completed'
    case 'IN_PROGRESS':
      return 'badge-progress'
    case 'PLANNING':
    case 'TODO':
      return 'badge-planning'
    default:
      return 'badge-default'
  }
}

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
  const [showLanding, setShowLanding] = useState(true)

  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [members, setMembers] = useState([])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('TEAM_MEMBER')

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
        : { name, email, password, role }

      const result = await apiRequest(path, 'POST', body)

      localStorage.setItem('worksphere_token', result.token)
      localStorage.setItem('worksphere_user', JSON.stringify(result))

      setToken(result.token)
      setUser(result)
      setSuccess('Welcome to WorkSphere! 🎉')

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
      setSuccess('Project created successfully! 🎉')
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }
  async function deleteProject(projectId) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this project?'
  )

  if (!confirmDelete) return

  setError('')
  setSuccess('')

  try {
    await apiRequest(`/api/projects/${projectId}`, 'DELETE', null, token)

    setSuccess('Project deleted successfully! 🗑️')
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
      setSuccess('New task added! ⚡')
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

      setSuccess('Task completed! Amazing work! 🏆')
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
      setSuccess('New team member added! 👥')
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }
if (showLanding && !token) {
  return (
    <div className="landing-page">

      <nav className="landing-navbar">
        <h2>🌈 WorkSphere</h2>
        <div>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <button onClick={() => {
            setAuthMode('login')
            setShowLanding(false)
          }}>Sign In</button>
          <button className="landing-join" onClick={() => {
            setAuthMode('register')
            setShowLanding(false)
          }}>Create Account ✨</button>
        </div>
      </nav>

      <section className="landing-hero" id="about">
        <span className="landing-tag">✨ YOUR DREAM WORKSPACE</span>
        <h1>Every project, task and team in one place.</h1>
        <p>
          Plan better. Work smarter. Grow together.
          Make teamwork simple, organised and fun!
        </p>

        <button onClick={() => {
          setAuthMode('register')
          setShowLanding(false)
        }}>
          Create Your Account 🚀
        </button>

        <button className="landing-login" onClick={() => {
          setAuthMode('login')
          setShowLanding(false)
        }}>
          Sign In →
        </button>
      </section>

      <section className="landing-board">
        <h2>📋 Your Workspace, Your Way</h2>
        <p>Keep your whole team on track!</p>

        <div className="landing-columns">
          <div className="landing-column todo">
            <h3>📝 To Do</h3>
            <p>Plan new ideas</p>
            <p>Prepare project tasks</p>
          </div>

          <div className="landing-column progress">
            <h3>🚀 In Progress</h3>
            <p>Work on projects</p>
            <p>Collaborate together</p>
          </div>

          <div className="landing-column done">
            <h3>🏆 Done</h3>
            <p>Complete your tasks</p>
            <p>Celebrate achievements</p>
          </div>
        </div>
      </section>

      <section className="landing-features" id="features">
        <h2>💜 Key Features</h2>
        <p>Everything you need to work better together.</p>

        <div className="landing-feature-grid">
          <div>📁 <h3>Project Management</h3>
            <p>Organise all your projects in one place.</p>
          </div>
          <div>⚡ <h3>Task Tracking</h3>
            <p>Manage tasks and track their progress.</p>
          </div>
          <div>👥 <h3>Team Collaboration</h3>
            <p>Bring your team together.</p>
          </div>
          <div>📊 <h3>Progress Tracking</h3>
            <p>See your team's achievements.</p>
          </div>
        </div>
      </section>

      <section className="landing-bottom">
        <h2>Ready to make great things happen? 🌸</h2>
        <p>Keep your whole team organised with WorkSphere.</p>
        <button onClick={() => {
          setAuthMode('register')
          setShowLanding(false)
        }}>
          Get Started — It's Free ✨
        </button>
      </section>

      <footer className="landing-footer">
        Made with 💜 for better teamwork · WorkSphere
      </footer>

    </div>
  )
}
  if (!token || !user) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <div className="auth-logo">🌈</div>
          <h1 className="brand-title">WorkSphere</h1>
          <p className="auth-tagline">✨ Plan better. Work smarter. Grow together.</p>

          <h2>
            {authMode === 'login' ? 'Welcome Back! 👋' : 'Join WorkSphere! 🎉'}
          </h2>
          <p className="auth-subtitle">
            {authMode === 'login'
              ? 'Login to continue your journey.'
              : 'Create your account and get started.'}
          </p>

          {error && <p className="alert error-alert">⚠️ {error}</p>}

          <form onSubmit={handleAuth}>
            {authMode === 'register' && (
              <input
                placeholder="👤 Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            )}
            {authMode === 'register' && (
  <>
    <label>💼 Select Your Role</label>
    <select
  value={role}
  onChange={e => setRole(e.target.value)}
  required
>
  <option value="TEAM_MEMBER">Team Member</option>
  <option value="PROJECT_MANAGER">Project Manager</option>
  <option value="DEVELOPER">Developer</option>
  <option value="DESIGNER">Designer</option>
</select>
  </>
)}
            <input
              type="email"
              placeholder="📧 Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="🔒 Password (minimum 8 characters)"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={8}
              required
            />

            <button className="primary-button auth-button" type="submit" disabled={loading}>
              {loading ? 'Please wait...' :
                authMode === 'login' ? '🚀 Login' : '✨ Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            {authMode === 'login'
              ? "Don't have an account?"
              : 'Already have an account?'}
            <button
              className="text-button"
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
  const progressPercentage = tasks.length === 0
  ? 0
  : Math.round((completedTasks.length / tasks.length) * 100)

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span>🌈</span>
          <h2>WorkSphere</h2>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          {Object.keys(pageIcons).map(page => (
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
              <span className="nav-icon">{pageIcons[page]}</span>
              {page}
            </p>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span>💡</span>
            <p>Small steps lead to big achievements!</p>
          </div>
          <button className="logout-button" onClick={logout}>
            🚪 Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="page-header">
          <div>
            <p className="eyebrow">YOUR WORKSPACE ✨</p>
            <h1>{pageIcons[activePage]} {activePage}</h1>
            <p>Welcome back, {user.name}! Let's make today productive. 🌸</p>
          </div>

          {activePage !== 'Settings' && (
            <button className="primary-button" onClick={() => {
              setShowForm(true)
              setError('')
              setSuccess('')
            }}>
              + New {activePage === 'My Tasks' ? 'Task' :
                activePage === 'Team Members' ? 'Member' : 'Project'} ✨
            </button>
          )}
        </header>

        {error && <p className="alert error-alert">⚠️ {error}</p>}
        {success && <p className="alert success-alert">🎉 {success}</p>}

        {showForm && (activePage === 'Dashboard' || activePage === 'My Projects') && (
          <form className="project-card form-card" onSubmit={addProject}>
            <h2>✨ Create New Project</h2>
            <input
              placeholder="📁 Project name"
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              required
            />
            <textarea
              placeholder="📝 Project description"
              value={projectDescription}
              onChange={e => setProjectDescription(e.target.value)}
            />
            <button className="primary-button" type="submit">🚀 Create Project</button>
            <button className="secondary-button" type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {showForm && activePage === 'My Tasks' && (
          <form className="project-card form-card" onSubmit={addTask}>
            <h2>⚡ Create New Task</h2>
            <input
              placeholder="✏️ Task title"
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
              required
            />

            <label>📁 Select Project</label>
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

            <label>🔥 Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)}>
              <option value="HIGH">🔥 High</option>
              <option value="MEDIUM">⭐ Medium</option>
              <option value="LOW">🌱 Low</option>
            </select>

            <button className="primary-button" type="submit" disabled={projects.length === 0}>
              ✨ Create Task
            </button>
            {projects.length === 0 && <p>Create a project first. 📁</p>}
            <button className="secondary-button" type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {showForm && activePage === 'Team Members' && (
          <form className="project-card form-card" onSubmit={addMember}>
            <h2>👥 Add Team Member</h2>
            <input
              placeholder="👤 Member name"
              value={memberName}
              onChange={e => setMemberName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="📧 Member email"
              value={memberEmail}
              onChange={e => setMemberEmail(e.target.value)}
              required
            />
            <label>💼 Role</label>
            <select value={memberRole} onChange={e => setMemberRole(e.target.value)}>
              <option>Developer</option>
              <option>Designer</option>
              <option>Manager</option>
              <option>Tester</option>
            </select>
            <label>🏢 Department</label>
            <input
              value={memberDepartment}
              onChange={e => setMemberDepartment(e.target.value)}
              required
            />
            <button className="primary-button" type="submit">➕ Add Member</button>
            <button className="secondary-button" type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome-banner">
              <div>
                <p>YOUR DAILY DOSE OF PRODUCTIVITY 🌈</p>
                <h2>Make great things happen! 🚀</h2>
                <span>Every completed task is a step forward. Keep going!</span>
              </div>
              <div className="banner-emoji">🌸✨</div>
            </section>

            <section className="stats">
              <div className="card stat-purple">
                <div className="stat-icon">📁</div>
                <h3>Total Projects</h3>
                <h2>{projects.length}</h2>
                <p>Ideas becoming reality ✨</p>
              </div>

              <div className="card stat-pink">
                <div className="stat-icon">⚡</div>
                <h3>Active Tasks</h3>
                <h2>{activeTasks.length}</h2>
                <p>Keep the momentum! 🚀</p>
              </div>

              <div className="card stat-orange">
                <div className="stat-icon">🏆</div>
                <h3>Completed Tasks</h3>
                <h2>{completedTasks.length}</h2>
                <p>Look at your progress! 🎉</p>
              </div>

              <div className="card stat-teal">
                <div className="stat-icon">👥</div>
                <h3>Team Members</h3>
                <h2>{members.length}</h2>
                <p>Better together! 💫</p>
              </div>
            </section>
            <section className="progress-card">
  <div className="section-heading">
    <div>
      <h2>📊 Your Task Progress</h2>
      <p>Every little achievement counts! 🌸</p>
    </div>
    <h2>{progressPercentage}%</h2>
  </div>

  <div className="progress-track">
    <div
      className="progress-fill"
      style={{ width: `${progressPercentage}%` }}
    ></div>
  </div>

  <p>
    🏆 {completedTasks.length} completed out of {tasks.length} tasks
  </p>
</section>

            <section className="projects">
              <div className="section-heading">
                <div>
                  <h2>📂 Recent Projects</h2>
                  <p>Your latest workspace activity</p>
                </div>
                <span>✨ {projects.length} projects</span>
              </div>

              {projects.slice(-3).map(project => (
                <div className="project-card" key={project.projectId}>
                  <h3>🎯 {project.projectName}</h3>
                  <p>{statusIcons[project.status] || '📌'} Status: {project.status}</p>
                  <p>👤 Owner ID: {project.ownerId ?? 'Not assigned'}</p>
                </div>
              ))}
              {projects.length === 0 && <p>🌱 No projects yet. Create your first project!</p>}
            </section>
          </>
        )}

        {activePage === 'My Projects' && (
          <section className="projects">
            <div className="section-heading">
              <div>
                <h2>📁 All Projects</h2>
                <p>Manage your amazing ideas</p>
              </div>
              <span>✨ {projects.length} projects</span>
            </div>

            {projects.map(project => (
              <div className="project-card" key={project.projectId}>
                <h3>🎯 {project.projectName}</h3>
                <p>{project.description}</p>
                <p>
  Status:
  <span className={`status-badge ${getBadgeClass(project.status)}`}>
    {statusIcons[project.status] || '📌'} {project.status}
  </span>
</p>
                
                <p>👤 Owner ID: {project.ownerId ?? 'Not assigned'}</p>
                 <button
      className="secondary-button"
      type="button"
      onClick={() => deleteProject(project.projectId)}
    >
      🗑️ Delete Project
    </button>
              </div>
            ))}
            {projects.length === 0 && <p>🌱 No projects available.</p>}
          </section>
        )}

        {activePage === 'My Tasks' && (
          <section className="projects">
            <div className="section-heading">
              <div>
                <h2>⚡ All Tasks</h2>
                <p>One task at a time, one win at a time!</p>
              </div>
              <span>✨ {tasks.length} tasks</span>
            </div>

            {tasks.map(task => (
              <div className="project-card" key={task.taskId}>
                <h3>✏️ {task.title}</h3>
                <p>
  Priority:
  <span className={`status-badge ${getBadgeClass(task.priority)}`}>
    {statusIcons[task.priority] || '⭐'} {task.priority}
  </span>
</p>

<p>
  Status:
  <span className={`status-badge ${getBadgeClass(task.status)}`}>
    {statusIcons[task.status] || '📌'} {task.status}
  </span>
</p>
                <p>📁 Project ID: {task.projectId}</p>
                {task.status !== 'COMPLETED' && (
                  <button className="primary-button" onClick={() => completeTask(task)}>
                    🏆 Mark Completed
                  </button>
                )}
              </div>
            ))}
            {tasks.length === 0 && <p>🌱 No tasks available. Add your first task!</p>}
          </section>
        )}

        {activePage === 'Team Members' && (
          <section className="projects">
            <div className="section-heading">
              <div>
                <h2>👥 Our Team</h2>
                <p>Great teams create great things!</p>
              </div>
              <span>💜 {members.length} members</span>
            </div>

            {members.map(member => (
  <div className="project-card member-card" key={member.memberId}>
    <div className="member-avatar">
      {member.name?.charAt(0).toUpperCase() || '👤'}
    </div>

    <div className="member-info">
      <h3>🌟 {member.name}</h3>
      <p>📧 {member.email}</p>
      <p>💼 Role: {member.role}</p>
      <p>🏢 Department: {member.department}</p>
    </div>
  </div>
))}
                
            {members.length === 0 && <p>🌱 No team members yet.</p>}
          </section>
        )}

        {activePage === 'Settings' && (
          <section className="projects settings-card">
            <h2>⚙️ Account Settings</h2>
            <p>👤 Name: {user.name}</p>
            <p>📧 Email: {user.email}</p>
            <p>💼 Role: {user.role}</p>
            <button className="logout-button" onClick={logout}>🚪 Logout</button>
          </section>
        )}

        <footer className="app-footer">
          Made with 💜 for better teamwork · WorkSphere ✨
        </footer>
      </main>
    </div>
  )
}

export default App
