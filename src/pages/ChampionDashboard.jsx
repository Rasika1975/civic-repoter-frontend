import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const ChampionDashboard = () => {
  const [pendingReports] = useState([
    { id: 1, title: 'Broken Traffic Light', reporter: 'John Doe', location: 'Main St & 2nd Ave', submitted: '2025-08-30' },
    { id: 2, title: 'Damaged Sidewalk', reporter: 'Jane Smith', location: 'Park Avenue', submitted: '2025-08-29' },
    { id: 3, title: 'Illegal Dumping', reporter: 'Mike Johnson', location: 'Industrial District', submitted: '2025-08-28' },
  ]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Champion Dashboard</h1>
          <p className="text-gray-600">Verify reports and guide community initiatives</p>
        </div>

        {/* Champion Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">28</div>
            <div className="text-sm text-gray-600">Pending Verification</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">156</div>
            <div className="text-sm text-gray-600">Verified This Month</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">12</div>
            <div className="text-sm text-gray-600">Champions in Network</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-2">4.9</div>
            <div className="text-sm text-gray-600">Accuracy Rating</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Verifications */}
          <div className="lg:col-span-2">
            <Card title="Reports Pending Verification">
              <div className="space-y-4">
                {pendingReports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{report.title}</h4>
                      <span className="text-xs text-gray-500">{report.submitted}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">👤 Reported by: {report.reporter}</p>
                    <p className="text-sm text-gray-600 mb-4">📍 {report.location}</p>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="success">✅ Approve</Button>
                      <Button size="sm" variant="danger">❌ Reject</Button>
                      <Button size="sm" variant="outline">👁️ Details</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Champion Tools */}
          <div>
            <Card title="Champion Tools">
              <div className="space-y-4">
                <Button className="w-full">
                  ✅ Verify Reports
                </Button>
                <Button variant="outline" className="w-full">
                  📈 Community Analytics
                </Button>
                <Button variant="secondary" className="w-full">
                  👥 Mentor New Champions
                </Button>
                <Button variant="outline" className="w-full">
                  📋 Generate Reports
                </Button>
              </div>
            </Card>

            <Card title="Recognition" className="mt-6">
              <div className="text-center">
                <div className="text-3xl mb-2">🏅</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">Gold Champion</div>
                <div className="text-sm text-gray-600 mb-4">Top 5% this quarter</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gold-500 h-2 rounded-full bg-yellow-500" style={{ width: '85%' }}></div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChampionDashboard;