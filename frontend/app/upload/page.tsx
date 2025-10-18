"use client";
import { useState } from 'react';
import { uploadReport } from '@/lib/api';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import Link from 'next/link';

export default function UploadPage() {
  useRequireAuth();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [reportId, setReportId] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) { setError('Please select a file'); return; }
    setError(null);
    setLoading(true);
    try {
      const res = await uploadReport(file, title);
      setReportId(res.report._id);
    } catch (e: any) {
      setError(e.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-lg mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Upload Report</h1>
      <p className="text-sm text-gray-600">Report (PDF ya image) upload karain. Gemini summary banay ga.</p>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="text"
          className="w-full border rounded px-3 py-2"
          placeholder="Optional title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="file"
          accept="application/pdf,image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full"
        />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button disabled={loading} className="px-4 py-2 rounded bg-black text-white disabled:opacity-60">{loading ? 'Uploading...' : 'Upload'}</button>
      </form>
      {reportId && (
        <div className="text-sm">
          Upload done. <Link href={`/reports/${reportId}`} className="underline">View report</Link>
        </div>
      )}
    </main>
  );
}
