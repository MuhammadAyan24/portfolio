import Link from 'next/link';

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold">HealthMate – Sehat ka Smart Dost</h1>
      <p className="mt-3 text-gray-600">
        Upload medical reports, get easy summaries in English + Roman Urdu.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link href="/login" className="px-4 py-2 rounded bg-black text-white">Login</Link>
        <Link href="/dashboard" className="px-4 py-2 rounded border">Continue</Link>
      </div>
    </main>
  );
}
