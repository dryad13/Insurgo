import { useMemo, useState } from 'react';
import { CONTENT } from '../content.js';

const SEED = [
  { sku: 'House blend', stock: 24, price: 4.5 },
  { sku: 'Oat milk', stock: 11, price: 1.25 },
  { sku: 'Ceramic mug', stock: 7, price: 18 },
];

function cloneSeed() {
  return SEED.map((row) => ({ ...row, sold: 0 }));
}

export default function SampleDashboard() {
  const [rows, setRows] = useState(cloneSeed);
  const [ticket, setTicket] = useState([]);

  const totals = useMemo(() => {
    const sold = rows.reduce((sum, r) => sum + r.sold, 0);
    const revenue = rows.reduce((sum, r) => sum + r.sold * r.price, 0);
    return { sold, revenue };
  }, [rows]);

  function ring(sku) {
    setRows((current) =>
      current.map((row) =>
        row.sku === sku && row.stock > 0
          ? { ...row, stock: row.stock - 1, sold: row.sold + 1 }
          : row,
      ),
    );
    setTicket((t) => [...t, { sku, at: Date.now() }].slice(-8));
  }

  return (
    <div className="demo-board">
      <div className="demo-toolbar">
        <span className="pill pill-dot">Sample data</span>
        <button type="button" className="btn btn-ghost" onClick={() => { setRows(cloneSeed()); setTicket([]); }}>
          {CONTENT.demo.reset}
        </button>
      </div>
      <div className="demo-grid">
        <article className="card">
          <h2 className="h3">POS</h2>
          <ul className="plain-list" style={{ marginTop: 12 }}>
            {rows.map((row) => (
              <li key={row.sku} className="demo-row">
                <span>
                  {row.sku}
                  <span className="mono" style={{ display: 'block', color: 'var(--text-quaternary)' }}>
                    ${row.price.toFixed(2)}
                  </span>
                </span>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={row.stock < 1}
                  onClick={() => ring(row.sku)}
                >
                  Ring up
                </button>
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2 className="h3">Inventory</h2>
          <ul className="plain-list" style={{ marginTop: 12 }}>
            {rows.map((row) => (
              <li key={row.sku} className="demo-row">
                <span>{row.sku}</span>
                <strong className={row.stock < 8 ? 'low' : ''}>{row.stock}</strong>
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2 className="h3">Today</h2>
          <p className="body" style={{ marginTop: 12 }}>
            {totals.sold} {totals.sold === 1 ? 'item' : 'items'} · ${totals.revenue.toFixed(2)}
          </p>
          <ol className="plain-list numbered" style={{ marginTop: 12 }}>
            {ticket.length === 0 && <li>No sample sales yet.</li>}
            {ticket.map((item) => (
              <li key={item.at}>{item.sku}</li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  );
}
