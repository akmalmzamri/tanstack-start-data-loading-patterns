import { Await, createFileRoute } from '@tanstack/react-router';

import { fetchPost } from '@/server/posts';

export const Route = createFileRoute('/data/await')({
  loader: async () => {
    const postPromise = fetchPost({ data: '1' });
    return { postPromise };
  },
  pendingComponent: () => <div>Loading...</div>,
  notFoundComponent: () => <div>Not found</div>,
  errorComponent: () => <div>Error</div>,
  component: RouteComponent,
});

function RouteComponent() {
  const { postPromise } = Route.useLoaderData();

  return (
    <div>
      <div className="text-base underline mb-4">Defer promise and wrap in Await component</div>
      <Await promise={postPromise} fallback={<div>Await loading...</div>}>
        {(result: { post: { title: string; body: string } }) => {
          const { post } = result;
          return (
            <div>
              <div className="text-lg font-bold capitalize">{post.title}</div>
              <div className="text-gray-500">{post.body}</div>
            </div>
          );
        }}
      </Await>
    </div>
  );
}
