import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const WorkerDashboard = () => {
  const [assignedReports] = useState([
    { id: 1, title: 'Fix Broken Streetlight', location: 'Main St & 5th Ave', priority: 'High', deadline: '2025-09-05' },
    { id: 2, title: 'Repair Pothole', location: 'Elm Street', priority: 'Medium', deadline: '2025-09-10' },
    { id: 3, title: 'Clean Graffiti', location: 'City Park', priority: 'Low', deadline: '2025-09-15' },
  ]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Worker Dashboard</h1>
          <p className="text-gray-600">Manage your assigned tasks and track completion</p>
        </div>

        {/* Worker Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">15</div>
            <div className="text-sm text-gray-600">Assigned Tasks</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">42</div>
            <div className="text-sm text-gray-600">Completed This Month</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-2">3</div>
            <div className="text-sm text-gray-600">Urgent Tasks</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">96%</div>
            <div className="text-sm text-gray-600">Completion Rate</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Assigned Reports */}
          <div className="lg:col-span-2">
            <Card title="Assigned Reports">
              <div className="space-y-4">
                {assignedReports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{report.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(report.priority)}`}>
                        {report.priority}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">📍 {report.location}</p>
                    <p className="text-sm text-gray-600 mb-4">⏰ Due: {report.deadline}</p>
                    <div className="flex space-x-2">
                      <Button size="sm">Mark Complete</Button>
                      <Button size="sm" variant="outline">View Details</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Quick Actions & Performance */}
          <div>
            <Card title="Quick Actions">
              <div className="space-y-4">
                <Button className="w-full">
                  📋 View All Tasks
                </Button>
                <Button variant="outline" className="w-full">
                  📊 Performance Report
                </Button>
                <Button variant="secondary" className="w-full">
                  🔧 Update Tools/Equipment
                </Button>
              </div>
            </Card>

            <Card title="Performance This Month" className="mt-6">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tasks Completed</span>
                  <span className="font-semibold">42/45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">On-Time Rate</span>
                  <span className="font-semibold text-green-600">98%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quality Score</span>
                  <span className="font-semibold text-blue-600">4.8/5</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerDashboard;
