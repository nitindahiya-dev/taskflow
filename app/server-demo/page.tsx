type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
};

async function getTasks(): Promise<Task[]> {
  const response = await fetch(
    'http://localhost:3000/api/tasks',
    {
      cache: 'no-store',
    }
  );

  return response.json();
}

export default async function ServerDemoPage() {
  const tasks = await getTasks();

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Server Side Rendering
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