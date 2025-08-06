import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { mockGoals, mockEvaluations, mockUsers, calculateTotalScore, getStatusColor } from '../utils/mockData';
import { 
  Target, 
  TrendingUp, 
  Users, 
  Award,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const { user } = useAuth();

  // Filter data based on user role
  const userGoals = mockGoals.filter(goal => goal.assigned_to === user?.id);
  const userEvaluations = mockEvaluations.filter(evaluation => evaluation.user_id === user?.id);
  const totalScore = calculateTotalScore(userEvaluations);

  // Chart data for performance trend
  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Performance Score',
        data: [3.2, 3.5, 3.8, 4.1, 4.3, 4.5],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const performanceOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Performance Trend',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
      },
    },
  };

  // Chart data for goal completion
  const goalCompletionData = {
    labels: ['Completed', 'In Progress', 'Not Started'],
    datasets: [
      {
        data: [2, 3, 1],
        backgroundColor: [
          'rgb(34, 197, 94)',
          'rgb(59, 130, 246)',
          'rgb(156, 163, 175)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const goalCompletionOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'Goal Status Distribution',
      },
    },
  };

  // Stats cards data
  const getStatsCards = () => {
    if (user?.role === 'employee') {
      return [
        {
          title: 'Active Goals',
          value: userGoals.filter(g => g.status === 'in_progress').length,
          icon: Target,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
        },
        {
          title: 'Performance Score',
          value: (totalScore || 0).toFixed(1),
          icon: Award,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
        },
        {
          title: 'Completed Goals',
          value: userGoals.filter(g => g.status === 'completed').length,
          icon: CheckCircle,
          color: 'text-purple-600',
          bgColor: 'bg-purple-50',
        },
        {
          title: 'Pending Evaluations',
          value: userEvaluations.filter(e => e.type === 'self' && !e.submitted).length,
          icon: Clock,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50',
        },
      ];
    } else if (user?.role === 'manager') {
      const teamGoals = mockGoals.filter(goal => goal.created_by === user?.id);
      const teamMembers = mockUsers.filter(u => u.role === 'employee');
      
      return [
        {
          title: 'Team Members',
          value: teamMembers.length,
          icon: Users,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
        },
        {
          title: 'Team Goals',
          value: teamGoals.length,
          icon: Target,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
        },
        {
          title: 'Pending Reviews',
          value: teamMembers.length * 2, // Mock data
          icon: Clock,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50',
        },
        {
          title: 'Average Team Score',
          value: '4.2',
          icon: TrendingUp,
          color: 'text-purple-600',
          bgColor: 'bg-purple-50',
        },
      ];
    } else {
      // Admin stats
      return [
        {
          title: 'Total Users',
          value: mockUsers.length,
          icon: Users,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
        },
        {
          title: 'Total Goals',
          value: mockGoals.length,
          icon: Target,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
        },
        {
          title: 'Active Evaluations',
          value: mockEvaluations.length,
          icon: Award,
          color: 'text-purple-600',
          bgColor: 'bg-purple-50',
        },
        {
          title: 'System Health',
          value: 'Good',
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
        },
      ];
    }
  };

  const statsCards = getStatsCards();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Performance Trend</h3>
            <p className="card-subtitle">Your performance over the last 6 months</p>
          </div>
          <div className="h-64">
            <Line data={performanceData} options={performanceOptions} />
          </div>
        </div>

        {/* Goal Completion Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Goal Status</h3>
            <p className="card-subtitle">Distribution of your goals by status</p>
          </div>
          <div className="h-64">
            <Doughnut data={goalCompletionData} options={goalCompletionOptions} />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Activity</h3>
          <p className="card-subtitle">Latest updates and notifications</p>
        </div>
        <div className="space-y-4">
          {userGoals.slice(0, 3).map((goal) => (
            <div key={goal.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Target className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{goal.title}</p>
                  <p className="text-xs text-gray-500">Due: {new Date(goal.deadline).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(goal.status)}`}>
                  {goal.status.replace('_', ' ')}
                </span>
                <span className="text-sm text-gray-500">{goal.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      {user?.role === 'manager' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
            <p className="card-subtitle">Common tasks for managers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Target className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm font-medium">Assign New Goal</span>
            </button>
            <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Award className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm font-medium">Review Evaluations</span>
            </button>
            <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Users className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm font-medium">Team Overview</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard; 