'use client';

import { useMemo } from 'react';

import Card from '../../src/components/ui/Card';
import Sidebar from '../../src/components/layout/Sidebar';
import TaskForm from '../../src/components/tasks/TaskForm';
import TaskList from '../../src/components/tasks/TaskList';
import TaskFilters from '../../src/components/tasks/TaskFilters';
import TaskStats from '../../src/components/tasks/TaskStats';
import { useApp } from '../../src/context/AppContext';

export default function DashboardClient() {
  const { tasks, createTask, deleteTask, toggleTask, search, filter } = useApp();

  const visibleTasks = useMemo(() => {
    let result = tasks;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(q) ||
          task.description.toLowerCase().includes(q)
      );
    }

    if (filter === 'active') {
      result = result.filter((task) => !task.completed);
    }

    if (filter === 'completed') {
      result = result.filter((task) => task.completed);
    }

    return result;
  }, [tasks, search, filter]);

  return (
    <main className="flex min-h-[calc(100vh-64px)]">
      <Sidebar />

      <section className="flex-1 space-y-6 p-6">
        <Card title="Create Task">
          <TaskForm onCreateTask={createTask} />
        </Card>

        <TaskStats tasks={tasks} />

        <Card title="Filter Tasks">
          <TaskFilters />
        </Card>

        <Card title="Task List">
          <TaskList
            tasks={visibleTasks}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
        </Card>
      </section>
    </main>
  );
}