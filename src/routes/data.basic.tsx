import { createFileRoute } from '@tanstack/react-router';

import { fetchPost } from '@/server/posts';

export const Route = createFileRoute('/data/basic')({
  loader: async () => {
    const data = await fetchPost({ data: '1' });
    return data;
  },
  pendingComponent: () => <div>Loading...</div>,
  notFoundComponent: () => <div>Not found</div>,
  errorComponent: () => <div>Error</div>,
  component: RouteComponent,
});

function RouteComponent() {
  const { post } = Route.useLoaderData() as any;
  return (
    <div>
      <div className="text-base underline mb-4">Basic data access pattern</div>
      <div className="text-lg font-bold capitalize">{post.title}</div>
      <div className="text-gray-500">{post.body}</div>
    </div>
  );
}
