# Performance Evaluation Management System (PEMS) - Frontend

A modern, responsive web application for managing employee performance evaluations, built with React.js and Tailwind CSS.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure login with role-based access control
- **Dashboard**: Role-specific dashboards with performance metrics and charts
- **Goal Management**: Create, assign, and track performance goals
- **Evaluations**: Self, peer, and manager evaluations with weighted scoring
- **Profile Management**: User profile settings and password management

### User Roles
- **Employee**: Self-evaluations, goal tracking, peer evaluations
- **Manager**: Goal assignment, team management, performance reviews
- **Admin**: System administration and user management

### Technical Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Real-time Charts**: Performance tracking with Chart.js
- **Form Validation**: Comprehensive input validation and error handling
- **Mock Data**: Complete demo data for testing all features

## 🛠️ Technology Stack

- **Frontend**: React.js 18.2.0
- **Styling**: Tailwind CSS 3.2.7
- **Charts**: Chart.js 4.2.1 with react-chartjs-2
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns
- **Routing**: React Router DOM

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **Modern web browser** (Chrome, Firefox, Safari, Edge)

## 🚀 Installation & Setup

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd pems-project
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Development Server
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## 👥 Demo Credentials

Use these credentials to test different user roles:

### Employee Account
- **Email**: john@company.com
- **Password**: password123
- **Role**: Employee

### Manager Account
- **Email**: sarah@company.com
- **Password**: password123
- **Role**: Manager

### Admin Account
- **Email**: admin@company.com
- **Password**: password123
- **Role**: Admin

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.js       # Main layout with sidebar
├── contexts/           # React contexts
│   └── AuthContext.js  # Authentication context
├── pages/              # Page components
│   ├── Dashboard.js    # Main dashboard
│   ├── Goals.js        # Goal management
│   ├── Evaluations.js  # Evaluation system
│   ├── Profile.js      # User profile
│   └── Login.js        # Login page
├── utils/              # Utility functions
│   └── mockData.js     # Mock data and helpers
├── App.js              # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## 🎯 Key Features Explained

### 1. Authentication System
- JWT-based authentication (simulated)
- Role-based access control
- Persistent login state
- Secure password handling

### 2. Dashboard
- **Employee Dashboard**: Personal goals, performance score, recent activity
- **Manager Dashboard**: Team overview, goal management, evaluation tracking
- **Admin Dashboard**: System statistics and user management

### 3. Goal Management
- Create and assign performance goals
- Track progress with visual indicators
- Set deadlines and metrics
- Filter goals by status

### 4. Evaluation System
- **Self Evaluation** (5% weight): Personal performance assessment
- **Peer Evaluation** (10% weight): Colleague feedback
- **Manager Evaluation** (85% weight): Goal achievement (70%) + Performance (15%)

### 5. Performance Scoring
The system calculates total performance scores using weighted averages:
- Manager Goal Score: 70%
- Manager Performance Score: 10%
- Self Evaluation: 5%
- Peer Evaluations: 10%

## 🎨 UI/UX Features

### Design System
- **Color Palette**: Professional blue-based theme
- **Typography**: Inter font family for readability
- **Components**: Consistent card-based layout
- **Responsive**: Mobile-first design approach

### Interactive Elements
- **Modals**: Clean form dialogs for data entry
- **Charts**: Interactive performance visualizations
- **Notifications**: Toast messages for user feedback
- **Loading States**: Smooth loading indicators

## 🔧 Customization

### Styling
The project uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Component styles in `src/index.css`
- Custom classes in the component files

### Mock Data
Edit `src/utils/mockData.js` to:
- Add more users
- Modify goals and evaluations
- Change scoring weights
- Update notification content

### Adding New Features
1. Create new components in `src/components/`
2. Add new pages in `src/pages/`
3. Update routing in `src/App.js`
4. Add mock data as needed

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag the `build` folder to Netlify
3. Configure build settings if needed

## 🧪 Testing

### Manual Testing Checklist
- [ ] Login with all user roles
- [ ] Navigate between all pages
- [ ] Create and edit goals (Manager role)
- [ ] Submit evaluations
- [ ] View performance charts
- [ ] Update profile information
- [ ] Test responsive design on mobile

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Development Notes

### State Management
- Uses React Context for authentication
- Local state for component-specific data
- Mock data for demonstration purposes

### Performance Considerations
- Lazy loading for large components
- Optimized chart rendering
- Efficient re-renders with React hooks

### Security Notes
- This is a frontend-only demo
- In production, implement proper backend authentication
- Add input sanitization and validation
- Use HTTPS for all communications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational and demonstration purposes.

## 🆘 Support

For questions or issues:
1. Check the demo credentials
2. Review the console for errors
3. Ensure all dependencies are installed
4. Try clearing browser cache

## 🎉 Acknowledgments

- **React.js** team for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Chart.js** for the beautiful charts
- **Lucide** for the icon set

---

**Note**: This is a frontend-only implementation with mock data. For production use, integrate with a backend API and implement proper authentication and data persistence. 