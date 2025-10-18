"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { clearToken, getToken } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function NavBar() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  useEffect(() => setAuthed(!!getToken()), []);

  return (
    <nav className="w-full border-b bg-white/70 backdrop-blur sticky top-0 z-10">
      <div className="max-w-5xl mx-auto flex items-center gap-4 p-3">
        <Link href="/dashboard" className="font-bold text-lg">HealthMate</Link>
        {authed && (
          <div className="flex items-center gap-3 text-sm">
            <Link href="/dashboard" className="hover:underline">Dashboard</Link>
            <Link href="/upload" className="hover:underline">Upload</Link>
            <Link href="/vitals" className="hover:underline">Vitals</Link>
            <button
              onClick={() => { clearToken(); router.replace('/login'); }}
              className="ml-3 px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
            >Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
}
