import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Make Your Voice Heard
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Report civic issues, track progress, and build a better community together
          </p>
          <div className="space-x-4">
            <Link to="/report">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Report an Issue
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card title="1. Report" className="text-center">
              <div className="text-4xl mb-4">📝</div>
              <p className="text-gray-600">
                Easily report civic issues with photos and location details
              </p>
            </Card>
            
            <Card title="2. Track" className="text-center">
              <div className="text-4xl mb-4">👀</div>
              <p className="text-gray-600">
                Follow the progress of your reports and community issues
              </p>
            </Card>
            
            <Card title="3. Impact" className="text-center">
              <div className="text-4xl mb-4">✅</div>
              <p className="text-gray-600">
                See real change happen and earn recognition for your contributions
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">1,234</div>
              <div className="text-gray-600">Issues Reported</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">856</div>
              <div className="text-gray-600">Issues Resolved</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">2,567</div>
              <div className="text-gray-600">Active Citizens</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">89%</div>
              <div className="text-gray-600">Resolution Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
