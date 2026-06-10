import { prisma } from '../../../../lib/prisma';

type Params = {
  params: {
    id: string;
  };
};

export async function GET(_: Request, { params }: Params) {
  const task = await prisma.task.findUnique({
    where: { id: params.id },
  });

  if (!task) {
    return Response.json({ error: 'Task not found' }, { status: 404 });
  }

  return Response.json(task);
}

export async function PUT(request: Request, { params }: Params) {
  const body = await request.json();

  const task = await prisma.task.update({
    where: { id: params.id },
    data: {
      title: body.title,
      description: body.description,
      completed: body.completed,
    },
  });

  return Response.json(task);
}

export async function DELETE(_: Request, { params }: Params) {
  await prisma.task.delete({
    where: { id: params.id },
  });

  return Response.json({ message: 'Deleted successfully' });
}