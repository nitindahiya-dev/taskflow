import Card from '../../src/components/ui/Card';
import Sidebar from '../../src/components/layout/Sidebar';

export default function DashboardPage() {
  return (
    <main className="flex min-h-[calc(100vh-64px)]">
      <Sidebar />

      <section className="flex-1 p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="Total Tasks">
            <p className="text-3xl font-bold">12</p>
          </Card>

          <Card title="Completed">
            <p className="text-3xl font-bold">7</p>
          </Card>

          <Card title="Pending">
            <p className="text-3xl font-bold">5</p>
          </Card>
        </div>

        <div className="mt-6">
          <Card title="Next step">
            <p className="text-neutral-600">
              In the next phase, we will build the task list, task form, and local state logic.
            </p>
          </Card>
        </div>
      </section>
    </main>
  );
}