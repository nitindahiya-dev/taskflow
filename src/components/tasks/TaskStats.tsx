import Card from '../ui/Card';
import { Task } from '../../types/task';

type Props = {
  tasks: Task[];
};

export default function TaskStats({ tasks }: Props) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = total - completed;

  return (
    <div className=" grid gap-4 md:grid-cols-3">
      <Card title="Total Tasks">
        <p className="text-3xl font-bold">{total}</p>
      </Card>

      <Card title="Active">
        <p className="text-3xl font-bold">{active}</p>
      </Card>

      <Card title="Completed">
        <p className="text-3xl font-bold">{completed}</p>
      </Card>
    </div>
  );
}