import { Link } from '@tanstack/react-router';

export default function Header() {
  return (
    <>
      <header className="p-4 flex justify-center items-center bg-black text-white">
        <Link className="text-xl font-bold absolute left-12" to="/">
          Home
        </Link>
        <div className="flex gap-12">
          <Link className="text-xl font-bold" to="/data/basic">
            Basic
          </Link>
          <Link className="text-xl font-bold" to="/data/use">
            React.use
          </Link>
          <Link className="text-xl font-bold" to="/data/await">
            Await
          </Link>
          <Link className="text-xl font-bold" to="/data/tq">
            TanStack Query
          </Link>
        </div>
      </header>
    </>
  );
}
