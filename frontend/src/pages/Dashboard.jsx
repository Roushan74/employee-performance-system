import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Users, TrendingUp, Award, BrainCircuit, Loader2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[70vh] flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
      </div>
    );
  }

  // Analytics Computation
  const totalEmployees = employees.length;
  const avgScore = totalEmployees > 0 
    ? Math.round(employees.reduce((acc, curr) => acc + curr.performanceScore, 0) / totalEmployees) 
    : 0;
  const topPerformers = employees.filter(e => e.performanceScore >= 85).length;
  
  // Department Distribution (for Pie Chart)
  const deptMap = {};
  employees.forEach(e => {
    deptMap[e.department] = (deptMap[e.department] || 0) + 1;
  });
  const deptData = Object.keys(deptMap).map(k => ({ name: k, value: deptMap[k] }));

  // Performance Data (for Bar Chart)
  const topEmployees = [...employees].sort((a,b) => b.performanceScore - a.performanceScore).slice(0, 5);

  // Experience analytics (for Line/Area Chart)
  const expMap = {};
  employees.forEach(e => {
    const range = e.experience <= 2 ? '0-2 Yrs' : e.experience <= 5 ? '3-5 Yrs' : e.experience <= 10 ? '6-10 Yrs' : '10+ Yrs';
    expMap[range] = (expMap[range] || 0) + 1;
  });
  const expData = Object.keys(expMap).sort().map(k => ({ name: k, count: expMap[k] }));
  
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Analytics Dashboard</h1>
        <button 
          onClick={fetchData} 
          className="text-sm font-medium px-4 py-2 bg-white rounded-lg text-indigo-600 border border-indigo-200 hover:bg-indigo-50 transition-colors shadow-sm"
        >
          Refresh Data
        </button>
      </div>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Employees" value={totalEmployees} icon={<Users size={24} />} color="text-indigo-600" bg="bg-indigo-100" />
        <StatCard title="Average Score" value={`${avgScore}/100`} icon={<TrendingUp size={24} />} color="text-emerald-600" bg="bg-emerald-100" />
        <StatCard title="Top Performers (85+)" value={topPerformers} icon={<Award size={24} />} color="text-amber-500" bg="bg-amber-100" />
        <StatCard title="AI Readiness" value="Active" icon={<BrainCircuit size={24} />} color="text-purple-600" bg="bg-purple-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Score Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transform transition-all hover:shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Top Performers Score</h3>
          <div className="h-64">
            {topEmployees.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topEmployees} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                  <Bar dataKey="performanceScore" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="Not enough data" />
            )}
          </div>
        </div>

        {/* Department Distribution Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transform transition-all hover:shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Department Distribution</h3>
          <div className="h-60 flex justify-center items-center">
            {deptData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={deptData} innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value" stroke="none">
                    {deptData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="Not enough data" />
            )}
          </div>
          <div className="flex justify-center gap-x-4 gap-y-2 mt-4 flex-wrap text-sm text-gray-600 font-medium">
            {deptData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></span>
                {d.name}
              </div>
            ))}
          </div>
        </div>

        {/* Experience Analytics Graph */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2 transform transition-all hover:shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Experience Level Distribution</h3>
          <div className="h-72">
            {expData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={expData} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                  <Area type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
               <EmptyState message="Not enough data" />
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

const EmptyState = ({ message }) => (
  <div className="h-full w-full flex flex-col items-center justify-center text-gray-400">
    <BrainCircuit className="h-10 w-10 mb-2 opacity-50" />
    <p>{message}</p>
  </div>
);

// Reusable Stat Card Component
const StatCard = ({ title, value, icon, color, bg }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-md">
    <div className={`p-4 rounded-xl ${bg} ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  </div>
);

export default Dashboard;
