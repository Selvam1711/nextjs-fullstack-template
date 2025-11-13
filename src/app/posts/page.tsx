import { prisma } from '@/lib/prisma';

export const revalidate = 60;

export default async function Posts() {
  const posts = await prisma.post.findMany({ include: { author: true }, take: 10 });
  return (
    <section>
      <h2 className="text-2xl font-semibold">Posts</h2>
      <div className="mt-4 space-y-4">
        {posts.map(p => (
          <article key={p.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-medium">{p.title}</h3>
            <p className="text-sm text-gray-600">By {p.author?.name ?? p.author?.email}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
