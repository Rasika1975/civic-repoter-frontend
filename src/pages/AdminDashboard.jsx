import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const AdminDashboard = () => {
  const [systemStats] = useState({
    totalUsers: 2567,
    activeReports: 156,
    resolvedToday: 23,
    systemUptime: '99.9%'
  });

  const [recentActivity] = useState([
    { id: 1, action: 'New user registered', user: 'Alice Cooper', time: '2 mins ago' },
    { id: 2, action: 'Report verified', user: 'Champion Bob', time: '5 mins ago' },
    { id: 3, action: 'Issue resolved', user: 'Worker John', time: '12 mins ago' },
  ]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">System overview and management controls</p>
        </div>

        {/* System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">{systemStats.totalUsers.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Users</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-2">{systemStats.activeReports}</div>
            <div className="text-sm text-gray-600">Active Reports</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">{systemStats.resolvedToday}</div>
            <div className="text-sm text-gray-600">Resolved Today</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">{systemStats.systemUptime}</div>
            <div className="text-sm text-gray-600">System Uptime</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card title="Recent System Activity">
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 border-l-4 border-blue-500 bg-blue-50">
                    <div>
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">by {activity.user}</p>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button variant="outline" className="w-full">
                  View Full Activity Log
                </Button>
              </div>
            </Card>
          </div>

          {/* Admin Tools */}
          <div>
            <Card title="Admin Tools">
              <div className="space-y-4">
                <Button className="w-full">
                  👥 Manage Users
                </Button>
                <Button variant="outline" className="w-full">
                  📊 System Analytics
                </Button>
                <Button variant="secondary" className="w-full">
                  ⚙️ System Settings
                </Button>
                <Button variant="warning" className="w-full">
                  🔧 Maintenance Mode
                </Button>
              </div>
            </Card>

            <Card title="System Health" className="mt-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Database</span>
                  <span className="text-green-600 font-semibold">✅ Healthy</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">API Services</span>
                  <span className="text-green-600 font-semibold">✅ Online</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Storage</span>
                  <span className="text-yellow-600 font-semibold">⚠️ 78% Used</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;