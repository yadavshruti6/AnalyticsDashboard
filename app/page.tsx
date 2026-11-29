'use client';

import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { format } from 'date-fns';
import { CalendarIcon, TrendingUp, Users } from 'lucide-react';

const metricData = [
  { title: "Revenue", value: "$24,000", trend: "up", icon: <TrendingUp className="text-green-500" /> },
  { title: "Users", value: "1,230", trend: "down", icon: <Users className="text-blue-500" /> },
  { title: "Conversions", value: "320", trend: "up", icon: <TrendingUp className="text-green-500" /> },
];

const lineData = [
  { name: 'Jan', value: 300 },
  { name: 'Feb', value: 600 },
  { name: 'Mar', value: 800 },
  { name: 'Apr', value: 1000 },
];

const barData = [
  { name: 'Mon', value: 500 },
  { name: 'Tue', value: 900 },
  { name: 'Wed', value: 700 },
  { name: 'Thu', value: 1000 },
  { name: 'Fri', value: 400 },
];

const pieData = [
  { name: 'Desktop', value: 60 },
  { name: 'Mobile', value: 30 },
  { name: 'Tablet', value: 10 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

export default function Dashboard() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <h1 className="text-3xl font-bold mb-6">Analytics Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {metricData.map((metric, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4 flex items-center justify-between cursor-pointer hover:shadow-lg transition">
            <div>
              <h2 className="text-sm text-gray-500">{metric.title}</h2>
              <p className="text-xl font-bold">{metric.value}</p>
            </div>
            {metric.icon}
          </div>
        ))}
      </div>

      <div className="mb-6 flex items-center gap-4">
        <CalendarIcon className="text-gray-500" />
        <p>{date ? format(date, 'PPP') : "Select Date"}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-2">Monthly Sales</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-2">Daily Visitors</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow md:col-span-2">
          <h2 className="font-semibold mb-2">Device Usage</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  );
}