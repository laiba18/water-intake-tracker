import { useState } from 'react';

export default function LogPage() {
  const [userId, setUserId] = useState('');
  const [date, setDate] = useState('');
  const [intakeMl, setIntakeMl] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('http://localhost:3001/water-log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, date, intakeMl: Number(intakeMl) })
    });

    setStatus(res.ok ? '✅ Logged successfully!' : '❌ Failed to log.');
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Log Water Intake</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input className="border p-2" placeholder="User ID" value={userId} onChange={e => setUserId(e.target.value)} required />
        <input className="border p-2" type="date" value={date} onChange={e => setDate(e.target.value)} required />
        <input className="border p-2" type="number" placeholder="Intake (ml)" value={intakeMl} onChange={e => setIntakeMl(e.target.value)} required />
        <button className="bg-blue-500 text-white py-2 rounded" type="submit">Submit</button>
        {status && <p>{status}</p>}
      </form>
    </div>
  );
}
