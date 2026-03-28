import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import TodoItem from '../components/TodoItem';
import AddTodoModal from '../components/AddTodoModal';
import './Dashboard.css';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all'); // all | active | completed

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const { data } = await api.get('/todos');
      setTodos(data);
    } catch (err) {
      console.error('Failed to fetch todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = (newTodo) => {
    setTodos([newTodo, ...todos]);
  };

  const updateTodo = (updatedTodo) => {
    setTodos(todos.map((t) => (t._id === updatedTodo._id ? updatedTodo : t)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t._id !== id));
  };

  const toggleComplete = async (todo) => {
    try {
      const { data } = await api.put(`/todos/${todo._id}`, {
        completed: !todo.completed,
      });
      updateTodo(data);
    } catch (err) {
      console.error('Failed to toggle todo:', err);
    }
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Check for overdue todos
  const overdueCount = todos.filter(
    (t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()
  ).length;

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dash-header">
        <div className="header-left">
          <div className="header-logo">
            <span>✅</span>
            <span className="logo-text">DoIt</span>
          </div>
        </div>
        <div className="header-right">
          <div className="user-badge">
            <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <span className="user-name">{user?.name}</span>
          </div>
          <button className="logout-btn" onClick={logout} title="Logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>
      </header>

      <main className="dash-main">
        {/* Stats Row */}
        <div className="stats-row page-enter">
          <div className="stat-card stat-total">
            <div className="stat-icon">📋</div>
            <div>
              <div className="stat-number">{totalCount}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
          <div className="stat-card stat-active">
            <div className="stat-icon">⚡</div>
            <div>
              <div className="stat-number">{totalCount - completedCount}</div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
          <div className="stat-card stat-done">
            <div className="stat-icon">🎉</div>
            <div>
              <div className="stat-number">{completedCount}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
          {overdueCount > 0 && (
            <div className="stat-card stat-overdue">
              <div className="stat-icon">⏰</div>
              <div>
                <div className="stat-number">{overdueCount}</div>
                <div className="stat-label">Overdue</div>
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {totalCount > 0 && (
          <div className="progress-section page-enter">
            <div className="progress-header">
              <span>Overall Progress</span>
              <span className="progress-pct">{progress}%</span>
            </div>
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Toolbar */}
        <div className="toolbar page-enter">
          <div className="filter-tabs">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                className={`filter-tab ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span className="filter-count">
                  {f === 'all' ? todos.length
                    : f === 'active' ? todos.filter(t => !t.completed).length
                    : todos.filter(t => t.completed).length}
                </span>
              </button>
            ))}
          </div>
          <button className="add-btn" onClick={() => setShowModal(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Task
          </button>
        </div>

        {/* Todos List */}
        <div className="todos-list">
          {loading ? (
            <div className="empty-state">
              <div className="loading-dots">
                <span /><span /><span />
              </div>
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="empty-state page-enter">
              <div className="empty-emoji">
                {filter === 'completed' ? '🏆' : filter === 'active' ? '🌟' : '🎯'}
              </div>
              <h3>
                {filter === 'completed' ? 'No completed tasks yet'
                  : filter === 'active' ? 'All caught up!'
                  : 'No tasks yet'}
              </h3>
              <p>
                {filter === 'completed' ? 'Complete some tasks to see them here'
                  : filter === 'active' ? 'All your tasks are done 🎉'
                  : 'Click "Add Task" to get started!'}
              </p>
              {filter === 'all' && (
                <button className="add-btn-empty" onClick={() => setShowModal(true)}>
                  + Add your first task
                </button>
              )}
            </div>
          ) : (
            filteredTodos.map((todo, i) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                index={i}
                onToggle={toggleComplete}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>
      </main>

      {showModal && (
        <AddTodoModal
          onClose={() => setShowModal(false)}
          onAdd={addTodo}
        />
      )}
    </div>
  );
}
