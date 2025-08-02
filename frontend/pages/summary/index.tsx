import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts';

interface SummaryItem {
  date: string;
  totalIntake: number;
  percentageOfGoal: number;
}

export default function SummaryPage() {
  const [userId, setUserId] = useState('');
  const [data, setData] = useState<SummaryItem[]>([]);

  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:3001/water-summary/${userId}`)
      .then(res => res.json())
      .then(setData);
  }, [userId]);

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Weekly Water Summary</h2>
      <input
        className="border p-2 mb-4"
        placeholder="Enter User ID"
        value={userId}
        onChange={e => setUserId(e.target.value)}
      />
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <ReferenceLine y={2000} stroke="red" strokeDasharray="3 3" label="Goal (2000ml)" />
            <Bar dataKey="totalIntake" fill="#3182ce" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
