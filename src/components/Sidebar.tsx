import Link from 'next/link';
export default function Sidebar() {
  return (
    <aside className="w-56">
      <div className="p-4 bg-white rounded shadow">
        <h4 className="font-semibold">Navigation</h4>
        <ul className="mt-3 space-y-2 text-sm">
          <li><Link href="/dashboard">Overview</Link></li>
          <li><Link href="/posts">Posts</Link></li>
          <li><Link href="/settings">Settings</Link></li>
        </ul>
      </div>
    </aside>
  );
}
