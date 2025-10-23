import { createFileRoute } from '@tanstack/react-router';
import { Suspense, use } from 'react';

import { fetchPost } from '@/server/posts';

export const Route = createFileRoute('/data/use')({
  loader: async () => {
    const postPromise = fetchPost({ data: '1' });
    return { postPromise };
  },
  pendingComponent: () => <div>Loading...</div>,
  notFoundComponent: () => <div>Not found</div>,
  errorComponent: () => <div>Error</div>,
  component: RouteComponent,
});

function Post() {
  const { postPromise } = Route.useLoaderData();
  const { post } = use(postPromise) as { post: { title: string; body: string } };

  return (
    <div>
      <div className="text-lg font-bold capitalize">{post.title}</div>
      <div className="text-gray-500">{post.body}</div>
    </div>
  );
}

function RouteComponent() {
  return (
    <div>
      <div className="text-base underline mb-4">Using React 19 use hook and wrap in Suspense</div>
      <Suspense fallback={<div>Suspense loading...</div>}>
        <Post />
      </Suspense>
    </div>
  );
}
