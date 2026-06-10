import { prisma } from '../../../lib/prisma';

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return Response.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description } = body;

  if (!title || !title.trim()) {
    return Response.json(
      { error: 'Title is required' },
      { status: 400 }
    );
  }

  const task = await prisma.task.create({
    data: {
      title,
      description: description ?? '',
    },
  });

  return Response.json(task, { status: 201 });
}