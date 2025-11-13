import Link from 'next/link';
export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold">NextJS Fullstack</Link>
        <nav className="flex gap-4 items-center">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/posts">Posts</Link>
          <Link href="/settings">Settings</Link>
        </nav>
      </div>
    </header>
  );
}
