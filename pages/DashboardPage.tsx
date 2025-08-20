
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AnalyticsData, Campaign, Kpi } from '../types';
import { MOCK_POSTS } from '../constants';


const KpiCard: React.FC<{ kpi: Kpi }> = ({ kpi }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
    <p className="text-sm text-gray-400">{kpi.title}</p>
    <p className="text-3xl font-bold mt-2">{kpi.value}</p>
    <p className={`text-sm mt-1 ${kpi.changeType === 'increase' ? 'text-green-400' : 'text-red-400'}`}>
      {kpi.change}
    </p>
  </div>
);

export default function DashboardPage({ analyticsData, campaigns }: { analyticsData: AnalyticsData; campaigns: Campaign[] }) {
  
  const getPostById = (postId: string) => {
    return MOCK_POSTS.find(p => p.id === postId);
  };
    
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard de Analytics</h1>
        <p className="text-gray-400 mt-1">Visão geral da performance de suas automações.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsData.kpis.map((kpi) => (
          <KpiCard key={kpi.title} kpi={kpi} />
        ))}
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
        <h2 className="text-xl font-semibold mb-4">Interações ao Longo do Tempo</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={analyticsData.performanceChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
              <XAxis dataKey="name" stroke="#A0AEC0" />
              <YAxis stroke="#A0AEC0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2D3748',
                  border: '1px solid #4A5568',
                  color: '#E2E8F0',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="comentarios" stroke="#8884d8" strokeWidth={2} name="Comentários" />
              <Line type="monotone" dataKey="dms" stroke="#82ca9d" strokeWidth={2} name="DMs Enviadas" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
        <h2 className="text-xl font-semibold mb-4">Desempenho por Campanha</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="p-3">Post</th>
                <th className="p-3">Campanha</th>
                <th className="p-3 text-center">Comentários</th>
                <th className="p-3 text-center">DMs Enviadas</th>
                <th className="p-3 text-center">Taxa de Conversão</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => {
                const post = getPostById(campaign.postId);
                const conversionRate = campaign.comments > 0 ? ((campaign.dms / campaign.comments) * 100).toFixed(1) : '0.0';
                return (
                  <tr key={campaign.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                    <td className="p-3">
                      <img src={post?.mediaUrl} alt="Post" className="w-12 h-12 object-cover rounded-md" />
                    </td>
                    <td className="p-3 font-medium">{campaign.name}</td>
                    <td className="p-3 text-center">{campaign.comments}</td>
                    <td className="p-3 text-center">{campaign.dms}</td>
                    <td className="p-3 text-center">{conversionRate}%</td>
                    <td className="p-3 text-center">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${campaign.isActive ? 'bg-green-500/20 text-green-300' : 'bg-gray-600/50 text-gray-400'}`}>
                        {campaign.isActive ? 'Ativa' : 'Inativa'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
