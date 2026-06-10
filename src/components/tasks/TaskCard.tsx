'use client';

import { Task } from '../../types/task';
import Button from '../ui/Button';
import Link from 'next/link';

type Props = {
  task: Task;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
};

export default function TaskCard({ task, onDelete, onToggle }: Props) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-4 shadow-sm">
      <Link href={`/tasks/${task.id}`}>
        <h3 className="font-bold cursor-pointer">
          {task.title}
        </h3>
      </Link>

      <p className="mt-1 text-sm text-neutral-600">{task.description}</p>

      <p className="mt-2 text-sm">
        Status: {task.completed ? 'Completed' : 'Pending'}
      </p>

      <div className="mt-3 flex gap-2">
        <Button onClick={() => onToggle(task.id)}>Toggle</Button>

        <Button variant="danger" onClick={() => onDelete(task.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}