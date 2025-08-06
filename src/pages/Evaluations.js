import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { mockEvaluations, mockUsers, calculateTotalScore } from '../utils/mockData';
import { 
  FileText, 
  User, 
  Award, 
  Star,
  Plus,
  Edit,
  Eye,
  CheckCircle,
  Clock
} from 'lucide-react';
import { format } from 'date-fns';

const Evaluations = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showEvaluationModal, setShowEvaluationModal] = useState(false);
  const [evaluationType, setEvaluationType] = useState('');

  // Filter evaluations based on user role
  const getUserEvaluations = () => {
    if (user?.role === 'employee') {
      return mockEvaluations.filter(evaluation => evaluation.user_id === user?.id);
    } else if (user?.role === 'manager') {
      return mockEvaluations.filter(evaluation => evaluation.evaluator_id === user?.id);
    } else {
      return mockEvaluations; // Admin sees all
    }
  };

  const evaluations = getUserEvaluations();
  const totalScore = calculateTotalScore(evaluations);

  const getEvaluationTypeLabel = (type) => {
    switch (type) {
      case 'self':
        return 'Self Evaluation';
      case 'peer':
        return 'Peer Evaluation';
      case 'manager':
        return 'Manager Evaluation';
      default:
        return 'Evaluation';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 4.5) return 'text-green-600';
    if (score >= 4.0) return 'text-blue-600';
    if (score >= 3.0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const EvaluationModal = () => {
    const [formData, setFormData] = useState({
      score: '',
      comments: '',
      evidence: '',
      goal_score: '',
      performance_score: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Submitting evaluation:', { type: evaluationType, ...formData });
      setShowEvaluationModal(false);
      setFormData({ score: '', comments: '', evidence: '', goal_score: '', performance_score: '' });
    };

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
          <div className="mt-3">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {getEvaluationTypeLabel(evaluationType)}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {evaluationType === 'manager' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Goal Achievement Score (1-5)</label>
                    <select
                      value={formData.goal_score}
                      onChange={(e) => setFormData({...formData, goal_score: e.target.value})}
                      className="input-field mt-1"
                      required
                    >
                      <option value="">Select score</option>
                      {[1, 2, 3, 4, 5].map(score => (
                        <option key={score} value={score}>{score}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Performance Score (1-5)</label>
                    <select
                      value={formData.performance_score}
                      onChange={(e) => setFormData({...formData, performance_score: e.target.value})}
                      className="input-field mt-1"
                      required
                    >
                      <option value="">Select score</option>
                      {[1, 2, 3, 4, 5].map(score => (
                        <option key={score} value={score}>{score}</option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Score (1-5)</label>
                  <select
                    value={formData.score}
                    onChange={(e) => setFormData({...formData, score: e.target.value})}
                    className="input-field mt-1"
                    required
                  >
                    <option value="">Select score</option>
                    {[1, 2, 3, 4, 5].map(score => (
                      <option key={score} value={score}>{score}</option>
                    ))}
                  </select>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Comments</label>
                <textarea
                  value={formData.comments}
                  onChange={(e) => setFormData({...formData, comments: e.target.value})}
                  className="input-field mt-1"
                  rows="3"
                  required
                />
              </div>

              {evaluationType === 'self' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Supporting Evidence</label>
                  <textarea
                    value={formData.evidence}
                    onChange={(e) => setFormData({...formData, evidence: e.target.value})}
                    className="input-field mt-1"
                    rows="3"
                    placeholder="Provide specific examples and achievements"
                  />
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowEvaluationModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Submit Evaluation
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Score Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center">
            <Award className="h-8 w-8 text-primary-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Score</p>
              <p className={`text-2xl font-bold ${getScoreColor(totalScore)}`}>
                {totalScore.toFixed(1)}/5.0
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Evaluations</p>
              <p className="text-2xl font-bold text-gray-900">{evaluations.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <Star className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">
                {evaluations.length > 0 
                  ? (evaluations.reduce((sum, evaluation) => sum + (evaluation.score || 0), 0) / evaluations.length).toFixed(1)
                  : '0.0'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Evaluations */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Evaluations</h3>
          <p className="card-subtitle">Latest evaluation submissions</p>
        </div>
        <div className="space-y-4">
          {evaluations.slice(0, 5).map((evaluation) => {
            const evaluator = mockUsers.find(u => u.id === evaluation.evaluator_id);
            return (
              <div key={evaluation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <FileText className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {getEvaluationTypeLabel(evaluation.type)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {evaluator?.name} • {format(new Date(evaluation.created_at), 'MMM dd, yyyy')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${getScoreColor(evaluation.score || evaluation.goal_score)}`}>
                    {evaluation.score || evaluation.goal_score}/5
                  </span>
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const SelfEvaluationTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Self Evaluation</h3>
          <p className="text-gray-600">Evaluate your own performance and achievements</p>
        </div>
        <button
          onClick={() => {
            setEvaluationType('self');
            setShowEvaluationModal(true);
          }}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Submit Self Evaluation
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <h4 className="card-title">Evaluation Guidelines</h4>
        </div>
        <div className="space-y-3 text-sm text-gray-600">
          <p>• Self-evaluations contribute 5% to your total performance score</p>
          <p>• Be honest and objective about your achievements</p>
          <p>• Provide specific examples and evidence to support your rating</p>
          <p>• Focus on measurable outcomes and improvements</p>
        </div>
      </div>
    </div>
  );

  const PeerEvaluationTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Peer Evaluations</h3>
          <p className="text-gray-600">Evaluate your colleagues and receive peer feedback</p>
        </div>
        <button
          onClick={() => {
            setEvaluationType('peer');
            setShowEvaluationModal(true);
          }}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Submit Peer Evaluation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockUsers.filter(u => u.role === 'employee' && u.id !== user?.id).map((peer) => (
          <div key={peer.id} className="card">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{peer.name}</p>
                <p className="text-sm text-gray-500">{peer.position}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Status:</span>
                <span className="text-green-600 font-medium">Pending</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Due:</span>
                <span className="text-gray-900">Mar 31, 2024</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                Evaluate Peer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ManagerEvaluationTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Manager Evaluations</h3>
          <p className="text-gray-600">Manager evaluations based on goals and performance</p>
        </div>
        {user?.role === 'manager' && (
          <button
            onClick={() => {
              setEvaluationType('manager');
              setShowEvaluationModal(true);
            }}
            className="btn-primary flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Submit Manager Evaluation
          </button>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <h4 className="card-title">Evaluation Components</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h5 className="font-medium text-gray-900">Goal Achievement (70%)</h5>
            <p className="text-sm text-gray-600">
              Evaluation based on progress towards assigned goals and objectives.
            </p>
          </div>
          <div className="space-y-3">
            <h5 className="font-medium text-gray-900">Performance (10%)</h5>
            <p className="text-sm text-gray-600">
              Overall performance assessment including skills, attitude, and contribution.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', component: OverviewTab },
    { id: 'self', label: 'Self Evaluation', component: SelfEvaluationTab },
    { id: 'peer', label: 'Peer Evaluation', component: PeerEvaluationTab },
    { id: 'manager', label: 'Manager Evaluation', component: ManagerEvaluationTab },
  ];

  const ActiveTabComponent = tabs.find(tab => tab.id === activeTab)?.component || OverviewTab;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Evaluations</h1>
        <p className="text-gray-600">Manage performance evaluations and feedback</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <ActiveTabComponent />

      {/* Evaluation Modal */}
      {showEvaluationModal && <EvaluationModal />}
    </div>
  );
};

export default Evaluations; 