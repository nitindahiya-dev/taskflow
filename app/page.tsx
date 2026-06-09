import Card from '../src/components/ui/Card';
import Button from '../src/components/ui/Button';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Card title="Welcome to TaskFlow">
        <p className="mb-4 text-neutral-600">
          This project will help you practice React components, props, state, hooks, Context API,
          and Next.js App Router step by step.
        </p>

        <div className="flex gap-3">
          <Link href="/dashboard">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}