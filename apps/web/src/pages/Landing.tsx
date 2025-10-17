import { useMemo, useState } from 'react';
import { LOAN_CATEGORIES, LoanCategory } from '../constants/loans';

function formatCurrency(amount: number) {
  return amount.toLocaleString('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 });
}

export default function Landing() {
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<LoanCategory['key']>('wedding');
  const selectedCategory = useMemo(() => LOAN_CATEGORIES.find(c => c.key === selectedCategoryKey)!, [selectedCategoryKey]);
  const [subcategoryKey, setSubcategoryKey] = useState(selectedCategory.subcategories[0]?.key ?? '');
  const [amount, setAmount] = useState<number>(selectedCategory.maxAmount ?? 100000);
  const [initialDeposit, setInitialDeposit] = useState<number>(0);
  const [years, setYears] = useState<number>(selectedCategory.defaultPeriodYears);

  const subcategories = selectedCategory.subcategories;
  const max = selectedCategory.maxAmount;

  const months = years * 12;
  const netLoan = Math.max(0, (max ? Math.min(amount, max) : amount) - initialDeposit);
  const monthlyInstallment = months > 0 ? Math.ceil(netLoan / months) : 0;

  return (
    <div style={{ padding: 24, display: 'grid', gap: 24 }}>
      <section style={{ display: 'grid', gap: 16 }}>
        <h2>Loan Categories</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {LOAN_CATEGORIES.map(cat => (
            <div key={cat.key} style={{ border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
              <div style={{ fontWeight: 600 }}>{cat.label}</div>
              <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                Max: {cat.maxAmount ? formatCurrency(cat.maxAmount) : 'Based on requirement'}
              </div>
              <div style={{ fontSize: 12, color: '#666' }}>Loan period: {cat.defaultPeriodYears} years</div>
              <ul style={{ marginTop: 8, paddingLeft: 16 }}>
                {cat.subcategories.map(s => (
                  <li key={s.key}>{s.label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: 'grid', gap: 16 }}>
        <h2>Loan Calculator</h2>
        <div style={{ display: 'grid', gap: 12, maxWidth: 720 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Category</span>
            <select
              value={selectedCategoryKey}
              onChange={(e) => {
                const key = e.target.value as LoanCategory['key'];
                setSelectedCategoryKey(key);
                const next = LOAN_CATEGORIES.find(c => c.key === key)!;
                setSubcategoryKey(next.subcategories[0]?.key ?? '');
                setYears(next.defaultPeriodYears);
                setAmount(next.maxAmount ?? 100000);
                setInitialDeposit(0);
              }}
            >
              {LOAN_CATEGORIES.map(c => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span>Subcategory</span>
            <select value={subcategoryKey} onChange={e => setSubcategoryKey(e.target.value)}>
              {subcategories.map(s => (
                <option key={s.key} value={s.key}>{s.label}</option>
              ))}
            </select>
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <label style={{ display: 'grid', gap: 6 }}>
              <span>Requested Amount ({max ? `Max ${formatCurrency(max)}` : 'Based on requirement'})</span>
              <input
                type="number"
                min={0}
                max={max ?? undefined}
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
              />
            </label>

            <label style={{ display: 'grid', gap: 6 }}>
              <span>Initial Deposit</span>
              <input
                type="number"
                min={0}
                value={initialDeposit}
                onChange={e => setInitialDeposit(Number(e.target.value))}
              />
            </label>
          </div>

          <label style={{ display: 'grid', gap: 6 }}>
            <span>Loan Period (years, max {selectedCategory.defaultPeriodYears})</span>
            <select value={years} onChange={e => setYears(Number(e.target.value))}>
              {Array.from({ length: selectedCategory.defaultPeriodYears }).map((_, i) => (
                <option key={i+1} value={i+1}>{i+1}</option>
              ))}
            </select>
          </label>

          <div style={{ marginTop: 12, borderTop: '1px solid #eee', paddingTop: 12 }}>
            <div>Net loan: <strong>{formatCurrency(netLoan)}</strong></div>
            <div>Months: <strong>{months}</strong></div>
            <div>Estimated monthly installment: <strong>{formatCurrency(monthlyInstallment)}</strong></div>
          </div>

          <div>
            <button style={{ padding: '10px 16px', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}
              onClick={() => {
                window.alert('Click Proceed on the next iteration to start application (UI coming soon).');
              }}
            >Proceed</button>
          </div>
        </div>
      </section>
    </div>
  );
}
