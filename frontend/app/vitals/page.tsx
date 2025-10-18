"use client";
import { useEffect, useState } from 'react';
import { addVital, listVitals, type Vital } from '@/lib/api';
import { useRequireAuth } from '@/hooks/useRequireAuth';

export default function VitalsPage() {
  useRequireAuth();
  const [vitals, setVitals] = useState<Vital[]>([]);
  const [type, setType] = useState<Vital['type']>('bp');
  const [systolic, setSystolic] = useState<string>('');
  const [diastolic, setDiastolic] = useState<string>('');
  const [value, setValue] = useState<string>('');
  const [unit, setUnit] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    listVitals().then((r) => setVitals(r.vitals)).catch((e) => setError(e.message));
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload: any = { type };
      if (type === 'bp') {
        payload.systolic = Number(systolic);
        payload.diastolic = Number(diastolic);
        payload.unit = 'mmHg';
      } else {
        payload.value = Number(value);
        payload.unit = unit;
      }
      await addVital(payload);
      const r = await listVitals();
      setVitals(r.vitals);
      setSystolic(''); setDiastolic(''); setValue(''); setUnit('');
    } catch (e: any) {
      setError(e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Add Vital</h1>
      <p className="text-sm text-gray-600">BP, Sugar, Weight waghera add karain. Tracking asaan.</p>
      <form onSubmit={onSubmit} className="space-y-3">
        <select className="w-full border rounded px-3 py-2" value={type} onChange={(e) => setType(e.target.value as any)}>
          <option value="bp">Blood Pressure</option>
          <option value="sugar">Sugar</option>
          <option value="weight">Weight</option>
          <option value="spo2">SpO2</option>
          <option value="pulse">Pulse</option>
          <option value="temp">Temperature</option>
        </select>
        {type === 'bp' ? (
          <div className="grid grid-cols-2 gap-2">
            <input className="border rounded px-3 py-2" placeholder="Systolic" value={systolic} onChange={(e) => setSystolic(e.target.value)} />
            <input className="border rounded px-3 py-2" placeholder="Diastolic" value={diastolic} onChange={(e) => setDiastolic(e.target.value)} />
          </div>
        ) : (
          <>
            <input className="w-full border rounded px-3 py-2" placeholder="Value" value={value} onChange={(e) => setValue(e.target.value)} />
            <input className="w-full border rounded px-3 py-2" placeholder="Unit (e.g., mg/dL, kg)" value={unit} onChange={(e) => setUnit(e.target.value)} />
          </>
        )}
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button disabled={loading} className="px-4 py-2 rounded bg-black text-white disabled:opacity-60">{loading ? 'Saving...' : 'Save'}</button>
      </form>

      <section>
        <h2 className="font-semibold mb-2">Your Vitals</h2>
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
