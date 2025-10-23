import { createServerFn } from '@tanstack/react-start';

export const fetchPost = createServerFn({ method: 'GET' })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${data}`);
    const post = (await res.json()) as { title: string; body: string };
    return { post };
  });
