import { createFileRoute } from '@tanstack/react-router';
import { Suspense } from 'react';

import { fetchPost } from '@/server/posts';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

const postQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ['post', id],
    queryFn: () => fetchPost({ data: id }),
  });

export const Route = createFileRoute('/data/tq')({
  loader: async ({ context }) => {
    context.queryClient.prefetchQuery(postQueryOptions('1'));
  },
  pendingComponent: () => <div>Loading...</div>,
  notFoundComponent: () => <div>Not found</div>,
  errorComponent: () => <div>Error</div>,
  component: RouteComponent,
});

function Post() {
  const {
    data: { post },
  } = useSuspenseQuery(postQueryOptions('1'));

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
      <div className="text-base underline mb-4">
        Fetch data with TanStack Query and wrap in Suspense
      </div>
      <Suspense fallback={<div>Suspense loading...</div>}>
        <Post />
      </Suspense>
    </div>
  );
}
