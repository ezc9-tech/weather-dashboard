import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function UvChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" stroke="#6b7280" />
        <YAxis stroke="#6b7280" />
        <Tooltip
          contentStyle={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          }}
          formatter={(value) => `${value} UV Index`}
          labelFormatter={(label) => `Date: ${label}`}
        />
        <Legend />
        <Bar
          dataKey="uv"
          fill="#f59e0b"
          radius={[8, 8, 0, 0]}
          activeBar={{ fill: '#d97706' }}
          name="UV Index"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default UvChart;