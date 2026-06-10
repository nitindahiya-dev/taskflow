type Props = {
  params: {
    id: string;
  };
};

export default function TaskDetailsPage({
  params,
}: Props) {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Task ID:
      </h1>

      <p>{params.id}</p>
    </div>
  );
}