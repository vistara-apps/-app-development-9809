import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Target } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Portfolio = () => {
  const { user } = useUser();
  const [investments, setInvestments] = useState([]);
  const [portfolioStats, setPortfolioStats] = useState({
    totalInvested: 0,
    totalValue: 0,
    totalROI: 0,
    activeInvestments: 0
  });

  // Mock investment data
  const mockInvestments = [
    {
      id: 1,
      startup_name: 'TechFlow AI',
      amount: 25000,
      date: '2023-06-15',
      current_value: 33500,
      roi: 34,
      status: 'active',
      industry: 'AI',
      stage: 'Series A',
      milestones_completed: 8,
      total_milestones: 12,
      last_update: '2024-01-15',
      performance_data: [25000, 26500, 28000, 30000, 31500, 33500]
    },
    {
      id: 2,
      startup_name: 'DataVis Analytics',
      amount: 15000,
      date: '2023-08-20',
      current_value: 19200,
      roi: 28,
      status: 'active',
      industry: 'Data Science',
      stage: 'Seed',
      milestones_completed: 6,
      total_milestones: 10,
      last_update: '2024-01-10',
      performance_data: [15000, 15800, 16500, 17200, 18100, 19200]
    },
    {
      id: 3,
      startup_name: 'GreenTech Solutions',
      amount: 10000,
      date: '2023-11-05',
      current_value: 11500,
      roi: 15,
      status: 'active',
      industry: 'CleanTech',
      stage: 'Pre-Seed',
      milestones_completed: 3,
      total_milestones: 8,
      last_update: '2024-01-12',
      performance_data: [10000, 10200, 10800, 11000, 11200, 11500]
    },
    {
      id: 4,
      startup_name: 'EcoMart',
      amount: 20000,
      date: '2023-03-10',
      current_value: 18000,
      roi: -10,
      status: 'underperforming',
      industry: 'E-commerce',
      stage: 'Series A',
      milestones_completed: 4,
      total_milestones: 12,
      last_update: '2024-01-08',
      performance_data: [20000, 19500, 19000, 18500, 18200, 18000]
    }
  ];

  useEffect(() => {
    setInvestments(mockInvestments);
    
    // Calculate portfolio stats
    const totalInvested = mockInvestments.reduce((sum, inv) => sum + inv.amount, 0);
    const totalValue = mockInvestments.reduce((sum, inv) => sum + inv.current_value, 0);
    const totalROI = ((totalValue - totalInvested) / totalInvested) * 100;
    const activeInvestments = mockInvestments.filter(inv => inv.status === 'active').length;

    setPortfolioStats({
      totalInvested,
      totalValue,
      totalROI,
      activeInvestments
    });
  }, []);

  // Portfolio performance chart data
  const chartData = {
    labels: ['6 months ago', '5 months ago', '4 months ago', '3 months ago', '2 months ago', 'Current'],
    datasets: [
      {
        label: 'Portfolio Value',
        data: [70000, 72300, 74800, 77200, 79800, 82200],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Portfolio Performance Over Time',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return '$' + (value / 1000).toFixed(0) + 'k';
          }
        }
      }
    }
  };

  if (user?.role !== 'investor') {
    return (
      <div className="container py-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Portfolio Access</h1>
          <p className="text-gray-600">This feature is only available for investors.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Investment Portfolio</h1>
          <p className="text-gray-600">Track your startup investments and performance</p>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-2 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">${portfolioStats.totalInvested.toLocaleString()}</h3>
              <p className="text-gray-600">Total Invested</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">${portfolioStats.totalValue.toLocaleString()}</h3>
              <p className="text-gray-600">Current Value</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${portfolioStats.totalROI >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              {portfolioStats.totalROI >= 0 ? 
                <TrendingUp className="text-green-600" size={24} /> : 
                <TrendingDown className="text-red-600" size={24} />
              }
            </div>
            <div>
              <h3 className={`text-2xl font-bold ${portfolioStats.totalROI >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {portfolioStats.totalROI >= 0 ? '+' : ''}{portfolioStats.totalROI.toFixed(1)}%
              </h3>
              <p className="text-gray-600">Total ROI</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Target className="text-purple-600" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">{portfolioStats.activeInvestments}</h3>
              <p className="text-gray-600">Active Investments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4">Portfolio Performance</h2>
        <div style={{ height: '400px' }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Investments List */}
      <div className="card">
        <h2 className="text-xl font-bold mb-6">Your Investments</h2>
        <div className="space-y-4">
          {investments.map((investment) => (
            <div key={investment.id} className="p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-3 gap-4">
                <div>
                  <h3 className="font-bold text-lg">{investment.startup_name}</h3>
                  <p className="text-gray-600">{investment.industry} • {investment.stage}</p>
                  <div className="flex items-center gap-2 mt-2 text-sm">
                    <Calendar size={16} className="text-gray-400" />
                    Invested {new Date(investment.date).toLocaleDateString()}
                  </div>
                </div>

                <div className="text-center">
                  <div className="mb-2">
                    <p className="text-sm text-gray-600">Investment</p>
                    <p className="font-bold">${investment.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Current Value</p>
                    <p className="font-bold">${investment.current_value.toLocaleString()}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="mb-2">
                    <span className={`text-lg font-bold ${
                      investment.roi >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {investment.roi >= 0 ? '+' : ''}{investment.roi}%
                    </span>
                    <p className="text-sm text-gray-600">ROI</p>
                  </div>
                  <span className={`status-badge ${
                    investment.status === 'active' ? 'status-active' : 
                    investment.status === 'underperforming' ? 'status-completed' : 'status-funding'
                  }`}>
                    {investment.status}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Milestones Progress</span>
                  <span>{investment.milestones_completed}/{investment.total_milestones}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${(investment.milestones_completed / investment.total_milestones) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Last update: {new Date(investment.last_update).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;