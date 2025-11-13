import Sidebar from '@/components/Sidebar';

export default function Dashboard() {
  return (
    <div className="flex gap-6">
      <Sidebar />
      <section className="flex-1">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded shadow">Card 1</div>
          <div className="p-4 bg-white rounded shadow">Card 2</div>
        </div>
      </section>
    </div>
  );
}
