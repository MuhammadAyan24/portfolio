"use client";
import { useEffect, useState } from 'react';
import { getReport, type Report } from '@/lib/api';
import { useParams } from 'next/navigation';
import { useRequireAuth } from '@/hooks/useRequireAuth';

export default function ReportDetailPage() {
  useRequireAuth();
  const params = useParams();
  const id = params?.id as string;
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getReport(id).then((r) => setReport(r.report)).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <main className="max-w-3xl mx-auto"><div className="text-red-600">{error}</div></main>;
  if (!report) return <main className="max-w-3xl mx-auto"><div>Loading...</div></main>;

  return (
    <main className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">{report.title || 'Report'}</h1>
      <div className="text-sm text-gray-600">Uploaded: {new Date(report.createdAt).toLocaleString()}</div>

      <section className="grid gap-3">
        <div className="border rounded p-3">
          <h2 className="font-semibold mb-1">AI Summary (English)</h2>
          <p className="whitespace-pre-wrap text-gray-800">{report.aiSummary?.english || 'No summary.'}</p>
        </div>
        <div className="border rounded p-3">
          <h2 className="font-semibold mb-1">AI Summary (Roman Urdu)</h2>
          <p className="whitespace-pre-wrap text-gray-800">{report.aiSummary?.romanUrdu || 'Koi summary nahi.'}</p>
        </div>
      </section>

      <a href={report.fileUrl} target="_blank" className="inline-block px-3 py-2 rounded border">Open Original File</a>
    </main>
  );
}
