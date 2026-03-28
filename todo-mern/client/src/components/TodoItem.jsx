import { useState } from 'react';
import api from '../api/axios';
import './TodoItem.css';

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const isOverdue = (dateStr, completed) => {
  if (!dateStr || completed) return false;
  return new Date(dateStr) < new Date();
};

export default function TodoItem({ todo, index, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: todo.title,
    description: todo.description || '',
    dueDate: todo.dueDate ? todo.dueDate.split('T')[0] : '',
  });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async () => {
    if (!editForm.title.trim()) return;
    setSaving(true);
    try {
      const { data } = await api.put(`/todos/${todo._id}`, {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        dueDate: editForm.dueDate || null,
      });
      onUpdate(data);
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update todo:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/todos/${todo._id}`);
      onDelete(todo._id);
    } catch (err) {
      console.error('Failed to delete todo:', err);
      setDeleting(false);
    }
  };

  const overdue = isOverdue(todo.dueDate, todo.completed);

  // Cycle through gradient colors per item
  const gradients = [
    'linear-gradient(135deg, #FF6B6B, #FF8E53)',
    'linear-gradient(135deg, #A855F7, #6366F1)',
    'linear-gradient(135deg, #4ECDC4, #3B82F6)',
    'linear-gradient(135deg, #F97316, #FFE66D)',
    'linear-gradient(135deg, #10B981, #4ECDC4)',
  ];
  const accent = gradients[index % gradients.length];

  return (
    <div
      className={`todo-item page-enter ${todo.completed ? 'completed' : ''} ${deleting ? 'deleting' : ''}`}
      style={{ '--item-accent': accent, animationDelay: `${index * 0.05}s` }}
    >
      <div className="todo-accent-bar" />

      {isEditing ? (
        <div className="todo-edit-form">
          <input
            className="edit-title-input"
            value={editForm.title}
            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
            placeholder="Task title"
            autoFocus
          />
          <textarea
            className="edit-desc-input"
            value={editForm.description}
            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
            placeholder="Description (optional)"
            rows={2}
          />
          <div className="edit-date-row">
            <label>📅 Due Date</label>
            <input
              type="date"
              className="edit-date-input"
              value={editForm.dueDate}
              onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
            />
          </div>
          <div className="edit-actions">
            <button className="save-btn" onClick={handleSave} disabled={saving}>
              {saving ? <span className="mini-spinner" /> : '✓ Save'}
            </button>
            <button className="cancel-btn" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="todo-content">
          <button
            className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
            onClick={() => onToggle(todo)}
            title={todo.completed ? 'Mark incomplete' : 'Mark complete'}
          >
            {todo.completed && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          <div className="todo-body">
            <p className="todo-title">{todo.title}</p>
            {todo.description && (
              <p className="todo-desc">{todo.description}</p>
            )}
            {todo.dueDate && (
              <span className={`due-badge ${overdue ? 'overdue' : ''}`}>
                {overdue ? '⏰' : '📅'} {formatDate(todo.dueDate)}
                {overdue && <span className="overdue-label"> · Overdue</span>}
              </span>
            )}
          </div>

          <div className="todo-actions">
            <button
              className="action-btn edit-btn"
              onClick={() => setIsEditing(true)}
              title="Edit"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button
              className="action-btn delete-btn"
              onClick={handleDelete}
              disabled={deleting}
              title="Delete"
            >
              {deleting ? <span className="mini-spinner dark" /> : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
