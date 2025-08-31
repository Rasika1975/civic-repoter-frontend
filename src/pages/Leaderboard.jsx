import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('citizens');
  
  const leaderboardData = {
    citizens: [
      { rank: 1, name: 'Sarah Johnson', points: 1250, reports: 45, badge: '🥇' },
      { rank: 2, name: 'Mike Chen', points: 980, reports: 38, badge: '🥈' },
      { rank: 3, name: 'Emma Davis', points: 875, reports: 32, badge: '🥉' },
      { rank: 4, name: 'James Wilson', points: 720, reports: 28, badge: '🏅' },
      { rank: 5, name: 'Lisa Anderson', points: 650, reports: 25, badge: '🏅' },
    ],
    workers: [
      { rank: 1, name: 'Tom Rodriguez', points: 2100, completed: 89, badge: '🥇' },
      { rank: 2, name: 'Anna Kowalski', points: 1890, completed: 76, badge: '🥈' },
      { rank: 3, name: 'David Park', points: 1654, completed: 68, badge: '🥉' },
      { rank: 4, name: 'Maria Garcia', points: 1432, completed: 59, badge: '🏅' },
      { rank: 5, name: 'John Smith', points: 1298, completed: 52, badge: '🏅' },
    ],
    champions: [
      { rank: 1, name: 'Dr. Rachel Green', points: 3200, verified: 234, badge: '🥇' },
      { rank: 2, name: 'Prof. Alan Turner', points: 2950, verified: 198, badge: '🥈' },
      { rank: 3, name: 'Michelle Brown', points: 2700, verified: 167, badge: '🥉' },
      { rank: 4, name: 'Robert Lee', points: 2400, verified: 145, badge: '🏅' },
      { rank: 5, name: 'Jennifer White', points: 2100, verified: 132, badge: '🏅' },
    ]
  };

  const tabs = [
    { key: 'citizens', label: 'Citizens', icon: '👥' },
    { key: 'workers', label: 'Workers', icon: '🔧' },
    { key: 'champions', label: 'Champions', icon: '🏆' }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Leaderboard</h1>
          <p className="text-gray-600">Celebrating our top contributors across all roles</p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Leaderboard */}
        <Card>
          <div className="space-y-4">
            {leaderboardData[activeTab].map((person) => (
              <div key={person.rank} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">{person.badge}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{person.name}</h4>
                    <p className="text-sm text-gray-600">
                      Rank #{person.rank} • {person.points} points
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    {activeTab === 'citizens' && `${person.reports} reports`}
                    {activeTab === 'workers' && `${person.completed} completed`}
                    {activeTab === 'champions' && `${person.verified} verified`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Monthly Challenge */}
        <Card title="Monthly Challenge" className="mt-6">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white">
            <h3 className="text-xl font-bold mb-2">🌟 Community Clean-Up Month</h3>
            <p className="mb-4">Report and help resolve waste management issues to earn bonus points!</p>
            <div className="flex justify-between items-center">
              <span>Progress: 67% complete</span>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
                Join Challenge
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Leaderboard;