import Link from 'next/link';

export default function ProjectNotFound() {
  return (
    <main className="py-16 text-center">
      <h1 className="mb-4 text-xl font-semibold">Project not found</h1>
      <Link href="/" className="underline">Back to work</Link>
    </main>
  );
}
