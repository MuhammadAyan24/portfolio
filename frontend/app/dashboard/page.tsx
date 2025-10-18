"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { listReports, listVitals, type Report, type Vital } from '@/lib/api';
import { useRequireAuth } from '@/hooks/useRequireAuth';

export default function DashboardPage() {
  useRequireAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [vitals, setVitals] = useState<Vital[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([listReports(), listVitals()])
      .then(([r, v]) => { setReports(r.reports); setVitals(v.vitals); })
      .catch((e) => setError(e.message || 'Failed'));
  }, []);

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
          <Link href="/upload" className="px-3 py-2 rounded bg-black text-white">Upload Report</Link>
          <Link href="/vitals" className="px-3 py-2 rounded border">Add Vital</Link>
        </div>
      </div>
      <p className="text-gray-600">Yahan pe aapko recent reports aur vitals dikhain ge. Simple aur asaan.</p>
      {error && <div className="text-sm text-red-600">{error}</div>}

      <section>
        <h2 className="font-semibold mb-2">Recent Reports</h2>
        <div className="grid gap-3">
          {reports.length === 0 && <div className="text-sm text-gray-500">No reports yet.</div>}
          {reports.map((r) => (
            <Link key={r._id} href={`/reports/${r._id}`} className="block border rounded p-3 hover:bg-gray-50">
              <div className="font-medium">{r.title || 'Untitled Report'}</div>
              <div className="text-xs text-gray-500">Type: {r.fileType.toUpperCase()} • {new Date(r.createdAt).toLocaleString()}</div>
              {r.aiSummary?.english && (
                <div className="text-sm text-gray-700 mt-1 line-clamp-2">{r.aiSummary.english}</div>
              )}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Recent Vitals</h2>
        <div className="grid gap-2">
          {vitals.length === 0 && <div className="text-sm text-gray-500">No vitals yet.</div>}
          {vitals.map((v) => (
            <div key={v._id} className="text-sm border rounded p-2">
              <span className="font-medium uppercase">{v.type}</span>: {v.type === 'bp' ? `${v.systolic}/${v.diastolic} mmHg` : `${v.value ?? '-'} ${v.unit ?? ''}`} — {new Date(v.createdAt).toLocaleString()}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
