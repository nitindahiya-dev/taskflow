'use client';

import { useEffect, useState } from 'react';

type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
};

export default function ClientDemoPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTasks() {
      const response = await fetch('/api/tasks');
      const data = await response.json();

      setTasks(data);
      setLoading(false);
    }

    loadTasks();
  }, []);

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Client Side Rendering
      </h1>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="border rounded p-4"
          >
            <h2>{task.title}</h2>
          </div>
        ))}
      </div>
    </main>
  );
}