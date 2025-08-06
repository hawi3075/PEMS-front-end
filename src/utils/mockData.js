// Mock data for the PEMS system

export const mockGoals = [
  {
    id: '1',
    title: 'Increase Sales Performance',
    description: 'Achieve 20% increase in sales revenue by implementing new strategies and improving customer relationships.',
    deadline: '2024-12-31',
    metrics: 'Revenue growth, customer satisfaction, sales calls',
    assigned_to: '1',
    created_by: '2',
    status: 'in_progress',
    progress: 65,
    created_at: '2024-01-15'
  },
  {
    id: '2',
    title: 'Complete Project Management Certification',
    description: 'Obtain PMP certification to enhance project management skills and lead larger initiatives.',
    deadline: '2024-06-30',
    metrics: 'Certification completion, exam score, skill application',
    assigned_to: '1',
    created_by: '2',
    status: 'not_started',
    progress: 0,
    created_at: '2024-02-01'
  },
  {
    id: '3',
    title: 'Improve Team Collaboration',
    description: 'Implement new collaboration tools and processes to enhance team productivity and communication.',
    deadline: '2024-09-30',
    metrics: 'Team satisfaction, project completion time, communication effectiveness',
    assigned_to: '4',
    created_by: '2',
    status: 'in_progress',
    progress: 40,
    created_at: '2024-01-20'
  }
];

export const mockEvaluations = [
  {
    id: '1',
    user_id: '1',
    evaluator_id: '1',
    type: 'self',
    score: 4,
    comments: 'I have been working hard to achieve my goals and have made good progress on the sales performance target.',
    evidence: 'Increased sales by 15% in Q1, completed 3 major client presentations',
    created_at: '2024-03-15'
  },
  {
    id: '2',
    user_id: '1',
    evaluator_id: '2',
    type: 'manager',
    goal_score: 4,
    performance_score: 4,
    comments: 'John has shown excellent progress towards his goals. His sales performance has improved significantly.',
    created_at: '2024-03-20'
  },
  {
    id: '3',
    user_id: '1',
    evaluator_id: '4',
    type: 'peer',
    score: 5,
    comments: 'John is a great team player and always willing to help others.',
    created_at: '2024-03-18'
  },
  {
    id: '4',
    user_id: '1',
    evaluator_id: '5',
    type: 'peer',
    score: 4,
    comments: 'John communicates well and contributes valuable ideas to team projects.',
    created_at: '2024-03-19'
  }
];

export const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@company.com',
    role: 'employee',
    department: 'Sales',
    position: 'Sales Representative'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@company.com',
    role: 'manager',
    department: 'Sales',
    position: 'Sales Manager'
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@company.com',
    role: 'admin',
    department: 'IT',
    position: 'System Administrator'
  },
  {
    id: '4',
    name: 'Mike Wilson',
    email: 'mike@company.com',
    role: 'employee',
    department: 'Marketing',
    position: 'Marketing Specialist'
  },
  {
    id: '5',
    name: 'Lisa Chen',
    email: 'lisa@company.com',
    role: 'employee',
    department: 'Sales',
    position: 'Sales Representative'
  }
];

export const mockNotifications = [
  {
    id: '1',
    user_id: '1',
    title: 'New Goal Assigned',
    message: 'You have been assigned a new goal: "Complete Project Management Certification"',
    type: 'goal_assignment',
    read: false,
    created_at: '2024-03-01'
  },
  {
    id: '2',
    user_id: '1',
    title: 'Evaluation Deadline',
    message: 'Your self-evaluation is due in 3 days. Please complete it before the deadline.',
    type: 'evaluation_reminder',
    read: true,
    created_at: '2024-03-10'
  },
  {
    id: '3',
    user_id: '1',
    title: 'Goal Progress Update',
    message: 'Your goal "Increase Sales Performance" is 65% complete. Great progress!',
    type: 'goal_update',
    read: false,
    created_at: '2024-03-15'
  }
];

// Helper functions
export const calculateTotalScore = (evaluations) => {
  if (!evaluations || evaluations.length === 0) return 0;
  
  let totalScore = 0;
  let totalWeight = 0;
  
  evaluations.forEach(evaluation => {
    switch (evaluation.type) {
      case 'self':
        totalScore += evaluation.score * 0.05; // 5% weight
        totalWeight += 0.05;
        break;
      case 'peer':
        totalScore += evaluation.score * 0.10; // 10% weight
        totalWeight += 0.10;
        break;
      case 'manager':
        if (evaluation.goal_score) {
          totalScore += evaluation.goal_score * 0.70; // 70% weight
          totalWeight += 0.70;
        }
        if (evaluation.performance_score) {
          totalScore += evaluation.performance_score * 0.10; // 10% weight
          totalWeight += 0.10;
        }
        break;
    }
  });
  
  return totalWeight > 0 ? (totalScore / totalWeight) : 0;
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'in_progress':
      return 'bg-blue-100 text-blue-800';
    case 'not_started':
      return 'bg-gray-100 text-gray-800';
    case 'overdue':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getRoleBadgeColor = (role) => {
  switch (role) {
    case 'admin':
      return 'bg-purple-100 text-purple-800';
    case 'manager':
      return 'bg-blue-100 text-blue-800';
    case 'employee':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}; 