import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

const CitizenDashboard = () => {
  const [reports] = useState([
    { id: 1, title: 'Broken Streetlight', status: 'In Progress', date: '2025-08-28', priority: 'Medium' },
    { id: 2, title: 'Pothole on Main St', status: 'Resolved', date: '2025-08-25', priority: 'High' },
    { id: 3, title: 'Garbage Collection Issue', status: 'Pending', date: '2025-08-30', priority: 'Low' },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'text-green-600 bg-green-100';
      case 'In Progress': return 'text-blue-600 bg-blue-100';
      case 'Pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Citizen Dashboard</h1>
          <p className="text-gray-600">Track your reports and community impact</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">12</div>
            <div className="text-sm text-gray-600">Total Reports</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">8</div>
            <div className="text-sm text-gray-600">Resolved</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-2">3</div>
            <div className="text-sm text-gray-600">In Progress</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">245</div>
            <div className="text-sm text-gray-600">Community Points</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Reports */}
          <div className="lg:col-span-2">
            <Card title="Recent Reports">
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-semibold text-gray-900">{report.title}</h4>
                      <p className="text-sm text-gray-600">Reported on {report.date}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link to="/my-reports">
                  <Button variant="outline" className="w-full">
                    View All Reports
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card title="Quick Actions">
              <div className="space-y-4">
                <Link to="/report">
                  <Button className="w-full">
                    📝 Report New Issue
                  </Button>
                </Link>
                <Link to="/leaderboard">
                  <Button variant="outline" className="w-full">
                    🏆 View Leaderboard
                  </Button>
                </Link>
                <Button variant="secondary" className="w-full">
                  📊 View Analytics
                </Button>
              </div>
            </Card>

            <Card title="Community Impact" className="mt-6">
              <div className="text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">Level 3 Reporter</div>
                <div className="text-sm text-gray-600 mb-4">245 / 500 points to next level</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '49%' }}></div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
