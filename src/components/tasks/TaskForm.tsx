'use client';

import { useState } from 'react';
import Button from '../ui/Button';

type TaskFormProps = {
  onCreateTask: (title: string, description: string) => void;
};

export default function TaskForm({ onCreateTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    onCreateTask(title, description);
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none"
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <Button type="submit">Create Task</Button>
    </form>
  );
}