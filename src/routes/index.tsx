import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({ component: App });

function App() {
  return (
    <div className="flex flex-col items-center justify-center p-24 gap-12">
      <h1 className="text-2xl font-bold">TanStack Start Data Loading Patterns</h1>
      <div className="flex gap-2">
        <Link
          className="hover:bg-slate-100  p-4 text-xl w-48 flex items-center justify-center h-48 text-wrap border border-slate-200 rounded-xl"
          to="/data/basic"
        >
          Basic Data Access Pattern
        </Link>
        <Link
          className="hover:bg-slate-100  p-4 text-xl w-48 flex items-center justify-center h-48 text-wrap border border-slate-200 rounded-xl"
          to="/data/use"
        >
          use hook and Suspense
        </Link>
        <Link
          className="hover:bg-slate-100  p-4 text-xl w-48 flex items-center justify-center h-48 text-wrap border border-slate-200 rounded-xl"
          to="/data/await"
        >
          Defer promise and Await
        </Link>
        <Link
          className="hover:bg-slate-100  p-4 text-xl w-48 flex items-center justify-center h-48 text-wrap border border-slate-200 rounded-xl"
          to="/data/tq"
        >
          TanStack Query and Suspense
        </Link>
      </div>
    </div>
  );
}
