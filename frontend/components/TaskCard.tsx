import React from 'react';
import { Task } from '../lib/api';

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (id: number, status: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onUpdateStatus,
  onEdit,
  onDelete,
}) => {
  const isOverdue = () => {
    if (task.status === 'completed' || !task.due_date) return false;
    return new Date(task.due_date) < new Date();
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getPriorityStyles = (prio: string) => {
    switch (prio) {
      case 'high':
        return 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/50';
      case 'medium':
        return 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50';
      case 'low':
      default:
        return 'bg-sky-50 text-sky-700 border-sky-100 dark:bg-sky-950/30 dark:text-sky-400 dark:border-sky-900/50';
    }
  };

  const getStatusBadgeStyles = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50';
      case 'in_progress':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-900/50';
      case 'todo':
      default:
        return 'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700';
    }
  };

  const getStatusLabel = (status: string) => {
    if (status === 'in_progress') return 'In Progress';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className={`group relative rounded-2xl border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:bg-zinc-900 ${
      task.status === 'completed' 
        ? 'border-zinc-150 dark:border-zinc-800 opacity-75' 
        : isOverdue() 
          ? 'border-red-200 dark:border-red-950 bg-red-50/10 dark:bg-red-950/5' 
          : 'border-zinc-100 dark:border-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700'
    }`}>
      {/* Top Section */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Complete Checkbox */}
          <button
            onClick={() => onUpdateStatus(task.id, task.status === 'completed' ? 'todo' : 'completed')}
            className={`flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-150 ${
              task.status === 'completed'
                ? 'bg-emerald-500 border-emerald-500 text-white'
                : 'border-zinc-300 bg-white hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-850'
            }`}
          >
            {task.status === 'completed' && (
              <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
          
          <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold uppercase tracking-wider ${getPriorityStyles(task.priority)}`}>
            {task.priority}
          </span>
          
          <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${getStatusBadgeStyles(task.status)}`}>
            {getStatusLabel(task.status)}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={() => onEdit(task)}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            title="Edit Task"
          >
            <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
            title="Delete Task"
          >
            <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-4">
        <h4 className={`text-base font-semibold text-zinc-950 dark:text-zinc-50 ${
          task.status === 'completed' ? 'line-through text-zinc-400 dark:text-zinc-500' : ''
        }`}>
          {task.title}
        </h4>
        {task.description && (
          <p className={`mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 ${
            task.status === 'completed' ? 'line-through text-zinc-400 dark:text-zinc-500' : ''
          }`}>
            {task.description}
          </p>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
        {/* Due Date */}
        <div className="flex items-center gap-1.5">
          <svg className={`h-4 w-4 ${isOverdue() ? 'text-red-500 animate-pulse' : 'text-zinc-400'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {task.due_date ? (
            <span className={`text-xs font-medium ${
              isOverdue() 
                ? 'text-red-600 dark:text-red-400 font-bold' 
                : 'text-zinc-500 dark:text-zinc-450'
            }`}>
              Due {formatDate(task.due_date)} {isOverdue() && '(Overdue)'}
            </span>
          ) : (
            <span className="text-xs text-zinc-400 italic">No due date</span>
          )}
        </div>

        {/* Quick Progress Change */}
        {task.status !== 'completed' && (
          <select
            value={task.status}
            onChange={(e) => onUpdateStatus(task.id, e.target.value)}
            className="text-xs bg-zinc-50 border border-zinc-200 rounded px-1.5 py-0.5 font-medium text-zinc-600 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Complete</option>
          </select>
        )}
      </div>
    </div>
  );
};
