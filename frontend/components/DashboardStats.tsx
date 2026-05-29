import React from 'react';
import { Task } from '../lib/api';

interface DashboardStatsProps {
  tasks: Task[];
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const todo = tasks.filter((t) => t.status === 'todo').length;
  const pending = todo + inProgress;
  const highPriority = tasks.filter((t) => t.priority === 'high' && t.status !== 'completed').length;

  const now = new Date();
  const overdue = tasks.filter((t) => {
    if (t.status === 'completed' || !t.due_date) return false;
    return new Date(t.due_date) < now;
  }).length;

  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    {
      name: 'Total Tasks',
      value: total,
      color: 'from-blue-500 to-indigo-600',
      textColor: 'text-indigo-600 dark:text-indigo-400',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      name: 'Pending Tasks',
      value: pending,
      color: 'from-amber-400 to-orange-500',
      textColor: 'text-amber-600 dark:text-amber-400',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      name: 'High Priority',
      value: highPriority,
      color: 'from-rose-500 to-red-600',
      textColor: 'text-rose-600 dark:text-rose-400',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
    },
    {
      name: 'Overdue Tasks',
      value: overdue,
      color: overdue > 0 ? 'from-red-600 to-red-800' : 'from-gray-500 to-gray-600',
      textColor: overdue > 0 ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-zinc-100 transition-all hover:shadow-md hover:border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.name}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
              <div className={`rounded-xl p-3 bg-zinc-50 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 ${stat.textColor}`}>
                {stat.icon}
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r" />
          </div>
        ))}
      </div>

      {/* Progress Card */}
      <div className="rounded-2xl bg-gradient-to-r from-zinc-900 to-black p-6 text-white shadow-xl dark:from-zinc-950 dark:to-zinc-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold tracking-tight">Your Progress</h3>
            <p className="text-sm text-zinc-400">
              You have completed <span className="text-emerald-400 font-medium">{completed}</span> out of{' '}
              <span className="font-medium text-white">{total}</span> total tasks. Keep going!
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-full md:w-64 bg-zinc-800 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <span className="text-xl font-bold font-mono text-emerald-400">{completionRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
