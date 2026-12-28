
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

  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [members, setMembers] = useState([])
  const [employees, setEmployees] = useState([])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [taskTitle, setTaskTitle] = useState('')
  const [taskProject, setTaskProject] = useState('')
  const [assignedEmployee, setAssignedEmployee] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [memberName, setMemberName] = useState('')
  const [memberEmail, setMemberEmail] = useState('')
  const [memberRole, setMemberRole] = useState('Developer')
  const [memberDepartment, setMemberDepartment] = useState('Engineering')

  
async function loadData(currentToken = token, currentUser = user) {
  const isEmployee = currentUser?.role?.toUpperCase() === 'EMPLOYEE'

const isManagerOrAdmin = ['ADMIN', 'MANAGER'].includes(
  currentUser?.role?.toUpperCase()
)

const [projectData, taskData, memberData, employeeData] = await Promise.all([
  apiRequest('/api/projects', 'GET', null, currentToken),

  apiRequest(
    isEmployee ? '/api/tasks/my-tasks' : '/api/tasks',
    'GET',
    null,
    currentToken
  ),

  apiRequest('/api/team', 'GET', null, currentToken),

  isManagerOrAdmin
    ? apiRequest('/api/users/employees', 'GET', null, currentToken)
    : Promise.resolve([])
])

setProjects(Array.isArray(projectData) ? projectData : [])
setTasks(Array.isArray(taskData) ? taskData : [])
setMembers(Array.isArray(memberData) ? memberData : [])
setEmployees(Array.isArray(employeeData) ? employeeData : [])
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
      setSuccess('Welcome to WorkSphere! 🎉')

      await loadData(result.token, result)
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

 async function addTask(e) {
  e.preventDefault()
  setError('')

  try {
    await apiRequest('/api/tasks', 'POST', {
      title: taskTitle,
      status: 'TODO',
      priority,
      projectId: Number(taskProject),
      assignedTo: assignedEmployee ? Number(assignedEmployee) : null
    }, token)

    setTaskTitle('')
    setTaskProject('')
    setAssignedEmployee('')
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

const userRole = user?.role?.toUpperCase()

const isAdmin = userRole === 'ADMIN'
const isManager = userRole === 'MANAGER'
const isEmployee = userRole === 'EMPLOYEE'

const canManageProjects = isAdmin || isManager
const canManageTasks = isAdmin || isManager
const canManageMembers = isAdmin || isManager

const visiblePages = [
  'Dashboard',
  'My Projects',
  'My Tasks',
  'Team Members',
  'Settings'
]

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
          {visiblePages.map(page => (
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
            

<h1>
  {activePage === 'Dashboard'
    ? (isAdmin ? '👑 Admin Dashboard' :
       isManager ? '🚀 Manager Dashboard' :
       '🌸 Employee Dashboard')
    : `${pageIcons[activePage]} ${activePage}`}
</h1>


<p>
  Welcome back, {user.name}!
  {isAdmin ? ' Manage your entire workspace. 👑' :
    isManager ? ' Lead your projects and team. 🚀' :
    ' Focus on your assigned tasks. 🌸'}
</p>

          </div>

          {(
  (activePage === 'Dashboard' || activePage === 'My Projects') && canManageProjects
) || (
  activePage === 'My Tasks' && canManageTasks
) || (
  activePage === 'Team Members' && canManageMembers
) ? (
            <button className="primary-button" onClick={() => {
              setShowForm(true)
              setError('')
              setSuccess('')
            }}>
              + New {activePage === 'My Tasks' ? 'Task' :
                activePage === 'Team Members' ? 'Member' : 'Project'} ✨
            </button>
          ) : null}
        </header>

        {error && <p className="alert error-alert">⚠️ {error}</p>}
        {success && <p className="alert success-alert">🎉 {success}</p>}

        {showForm && canManageProjects && (activePage === 'Dashboard' || activePage === 'My Projects') && (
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

        {showForm && canManageTasks && activePage === 'My Tasks' && (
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

            <label>👤 Assign Employee</label>
<select
  value={assignedEmployee}
  onChange={e => setAssignedEmployee(e.target.value)}
>
  <option value="">Unassigned</option>

  {employees.map(employee => (
    <option key={employee.userId} value={employee.userId}>
      {employee.name} ({employee.email})
    </option>
  ))}
</select>

            <button className="primary-button" type="submit" disabled={projects.length === 0}>
              ✨ Create Task
            </button>
            {projects.length === 0 && <p>Create a project first. 📁</p>}
            <button className="secondary-button" type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        )}

        {showForm && canManageMembers && activePage === 'Team Members' && (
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
                
<p>
  {isAdmin ? 'ADMIN WORKSPACE 👑' :
    isManager ? 'MANAGER WORKSPACE 🚀' :
    'YOUR DAILY WORKSPACE 🌸'}
</p>

<h2>
  {isAdmin ? 'Manage Your Entire Workspace!' :
    isManager ? 'Lead Your Team to Success!' :
    'Make Progress One Task at a Time!'}
</h2>

<span>
  {isAdmin ? 'Monitor projects, tasks and team activity.' :
    isManager ? 'Organize projects and track your team progress.' :
    'Complete your assigned tasks and track your progress.'}
</span>

              </div>
              <div className="banner-emoji">🌸✨</div>
            </section>

            
<section className="stats">
  <div className="card stat-purple">
    <div className="stat-icon">📁</div>
    <h3>{isEmployee ? 'Assigned Projects' : 'Total Projects'}</h3>
    <h2>{projects.length}</h2>
    <p>{isEmployee ? 'Your project workspace ✨' : 'Ideas becoming reality ✨'}</p>
  </div>

  <div className="card stat-pink">
    <div className="stat-icon">⚡</div>
    <h3>{isEmployee ? 'My Active Tasks' : 'Active Tasks'}</h3>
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
              
          
<div className="section-header">
  <div>
    <h2>{isEmployee ? '📂 My Assigned Projects' : '📂 Recent Projects'}</h2>
    <p>
      {isEmployee
        ? 'Projects assigned to you'
        : 'Your latest workspace activity'}
    </p>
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

{projects.length === 0 && (
  <p>
    {isEmployee
      ? '🌱 No projects have been assigned to you yet.'
      : '🌱 No projects yet. Create your first project!'}
  </p>
)}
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
              </div>
            ))}
            {projects.length === 0 && <p>🌱 No projects available.</p>}
          </section>
        )}

   
{activePage === 'My Tasks' && (
  <section className="projects">
    <div className="section-heading">
      <div>
        <h2>{isEmployee ? '⚡ My Assigned Tasks' : '⚡ All Tasks'}</h2>
        <p>
          {isEmployee
            ? 'Your tasks, your progress!'
            : 'One task at a time, one win at a time!'}
        </p>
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
          <button
            className="primary-button"
            onClick={() => completeTask(task)}
          >
            🏆 Mark Completed
          </button>
        )}
      </div>
    ))}

    {tasks.length === 0 && (
      <p>
        {isEmployee
          ? '🌱 No tasks have been assigned to you yet.'
          : '🌱 No tasks available. Add your first task!'}
      </p>
    )}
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
