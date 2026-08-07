import { UISchema } from '../types';

export interface PresetTemplate {
  id: string;
  name: string;
  category: string;
  prompt: string;
  icon: string;
  description: string;
  schema: UISchema;
}

export const PRESET_TEMPLATES: PresetTemplate[] = [
  {
    id: 'burn-rate',
    name: 'Startup Burn Rate',
    category: 'Finance',
    prompt: 'Create a dashboard to track startup burn rate and runway',
    icon: 'Flame',
    description: 'Track cash runway, monthly burn, net revenue, and team expenses',
    schema: {
      title: 'Startup Burn Rate & Financial Runway',
      description: 'Real-time financial metrics, runway projections, and expense breakdown for leadership',
      category: 'Finance',
      components: [
        {
          id: 'card-runway',
          type: 'card',
          title: 'Cash Runway',
          value: '14.2 Months',
          subtitle: 'Cash balance: $1,420,000',
          change: '+1.5 months from funding',
          changeType: 'positive',
          icon: 'Clock',
          variant: 'primary',
        },
        {
          id: 'card-burn',
          type: 'card',
          title: 'Monthly Gross Burn',
          value: '$98,500',
          subtitle: 'Target: $100,000/mo',
          change: '-4.2% vs last month',
          changeType: 'positive',
          icon: 'Flame',
          variant: 'warning',
        },
        {
          id: 'card-arr',
          type: 'card',
          title: 'Annual Recurring Revenue',
          value: '$340,000',
          subtitle: 'MRR: $28,333',
          change: '+18.5% YoY growth',
          changeType: 'positive',
          icon: 'TrendingUp',
          variant: 'success',
        },
        {
          id: 'card-netburn',
          type: 'card',
          title: 'Net Monthly Burn',
          value: '$70,167',
          subtitle: 'Gross burn - MRR',
          change: '-6.8% variance',
          changeType: 'positive',
          icon: 'DollarSign',
          variant: 'default',
        },
        {
          id: 'banner-runway-alert',
          type: 'banner',
          title: 'Series A Preparation Advisory',
          message: 'Runway currently stands at 14 months. It is recommended to kick off pitch deck prep 6 months prior to the 10-month threshold.',
          variant: 'info',
        },
        {
          id: 'chart-burn-trend',
          type: 'chart',
          title: 'Burn Rate vs Revenue Projection',
          chartType: 'area',
          xAxisKey: 'month',
          description: '6-month trailing burn comparison against monthly recurring revenue',
          dataKeys: [
            { key: 'grossBurn', label: 'Gross Burn ($)', color: '#f87171' },
            { key: 'revenue', label: 'Revenue ($)', color: '#34d399' },
            { key: 'netBurn', label: 'Net Burn ($)', color: '#fbbf24' },
          ],
          data: [
            { month: 'Jan', grossBurn: 105000, revenue: 18000, netBurn: 87000 },
            { month: 'Feb', grossBurn: 102000, revenue: 20500, netBurn: 81500 },
            { month: 'Mar', grossBurn: 99000, revenue: 22000, netBurn: 77000 },
            { month: 'Apr', grossBurn: 101000, revenue: 24500, netBurn: 76500 },
            { month: 'May', grossBurn: 97500, revenue: 26000, netBurn: 71500 },
            { month: 'Jun', grossBurn: 98500, revenue: 28333, netBurn: 70167 },
          ],
        },
        {
          id: 'table-department-expenses',
          type: 'table',
          title: 'Department Expense Allocation',
          description: 'Detailed monthly breakdown by organizational unit',
          columns: ['Department', 'Budgeted ($)', 'Actual ($)', 'Variance', 'Lead Owner'],
          rows: [
            { Department: 'Engineering & Product', 'Budgeted ($)': 55000, 'Actual ($)': 52400, Variance: '-4.7% (Under)', 'Lead Owner': 'Sarah Chen' },
            { Department: 'Sales & Marketing', 'Budgeted ($)': 28000, 'Actual ($)': 29100, Variance: '+3.9% (Over)', 'Lead Owner': 'Alex Rivera' },
            { Department: 'Operations & Legal', 'Budgeted ($)': 12000, 'Actual ($)': 10800, Variance: '-10.0% (Under)', 'Lead Owner': 'Maya Lin' },
            { Department: 'Cloud Infrastructure', 'Budgeted ($)': 8000, 'Actual ($)': 6200, Variance: '-22.5% (Under)', 'Lead Owner': 'David Miller' },
          ],
        },
        {
          id: 'form-log-expense',
          type: 'form',
          title: 'Quick Expense Entry',
          description: 'Log new departmental expenses to keep metrics updated',
          submitLabel: 'Record Expense',
          fields: [
            { id: 'f1', name: 'category', label: 'Expense Category', type: 'select', options: ['Engineering', 'Marketing', 'Infrastructure', 'Legal', 'Payroll'], required: true },
            { id: 'f2', name: 'amount', label: 'Amount ($)', type: 'number', placeholder: 'e.g. 2500', required: true },
            { id: 'f3', name: 'vendor', label: 'Vendor / Provider', type: 'text', placeholder: 'e.g. AWS Cloud Services', required: true },
            { id: 'f4', name: 'date', label: 'Transaction Date', type: 'date', required: true },
            { id: 'f5', name: 'notes', label: 'Business Purpose', type: 'textarea', placeholder: 'Brief explanation for finance team audit' },
          ],
        },
      ],
    },
  },
  {
    id: 'student-marks',
    name: 'Student Marks Dashboard',
    category: 'Education',
    prompt: 'Student marks and academic progress dashboard',
    icon: 'GraduationCap',
    description: 'Track grades, GPA, subject scores, and assignment submissions',
    schema: {
      title: 'Academic Performance & Marks Portal',
      description: 'Comprehensive overview of coursework, semester GPA, and subject breakdown',
      category: 'Education',
      components: [
        {
          id: 'card-gpa',
          type: 'card',
          title: 'Semester GPA',
          value: '3.88 / 4.0',
          subtitle: 'Top 5% of class',
          change: '+0.12 vs last semester',
          changeType: 'positive',
          icon: 'Award',
          variant: 'primary',
        },
        {
          id: 'card-credits',
          type: 'card',
          title: 'Credits Completed',
          value: '84 / 120',
          subtitle: '70% degree completion',
          change: '16 credits this term',
          changeType: 'neutral',
          icon: 'BookOpen',
          variant: 'default',
        },
        {
          id: 'card-avg-score',
          type: 'card',
          title: 'Average Subject Score',
          value: '91.4%',
          subtitle: 'Highest: Computer Science (97%)',
          change: '+2.3%',
          changeType: 'positive',
          icon: 'BarChart2',
          variant: 'success',
        },
        {
          id: 'card-pending-assignments',
          type: 'card',
          title: 'Pending Assignments',
          value: '3 Due Soon',
          subtitle: 'Next due in 2 days',
          change: '2 Graded this week',
          changeType: 'neutral',
          icon: 'Clock',
          variant: 'warning',
        },
        {
          id: 'chart-subject-performance',
          type: 'chart',
          title: 'Subject Score Comparison',
          chartType: 'bar',
          xAxisKey: 'subject',
          description: 'Midterm vs Final Exam scores across current enrolled subjects',
          dataKeys: [
            { key: 'midterm', label: 'Midterm Score (%)', color: '#818cf8' },
            { key: 'final', label: 'Final Exam (%)', color: '#34d399' },
          ],
          data: [
            { subject: 'Data Structures', midterm: 88, final: 95 },
            { subject: 'Algorithms', midterm: 92, final: 96 },
            { subject: 'Linear Algebra', midterm: 84, final: 89 },
            { subject: 'Web Dev', midterm: 94, final: 98 },
            { subject: 'Operating Systems', midterm: 82, final: 87 },
          ],
        },
        {
          id: 'table-grades-breakdown',
          type: 'table',
          title: 'Detailed Enrolled Subject Grades',
          columns: ['Code', 'Subject Name', 'Credits', 'Grade', 'Score', 'Status'],
          rows: [
            { Code: 'CS301', 'Subject Name': 'Data Structures & Algorithms', Credits: 4, Grade: 'A', Score: '95%', Status: 'Passed' },
            { Code: 'CS304', 'Subject Name': 'Full-Stack Web Engineering', Credits: 4, Grade: 'A+', Score: '98%', Status: 'Passed' },
            { Code: 'MATH202', 'Subject Name': 'Applied Linear Algebra', Credits: 3, Grade: 'B+', Score: '89%', Status: 'Passed' },
            { Code: 'CS308', 'Subject Name': 'Operating Systems Architecture', Credits: 3, Grade: 'B+', Score: '87%', Status: 'Passed' },
          ],
        },
        {
          id: 'list-assignments',
          type: 'list',
          title: 'Coursework & Upcoming Deadlines',
          items: [
            { id: 'a1', text: 'CS304 - Building a Custom Microservice API', status: 'in_progress', tag: 'Due Aug 12', subtitle: 'Weight: 15% of final mark' },
            { id: 'a2', text: 'MATH202 - Eigenvector Problem Set 4', status: 'pending', tag: 'Due Aug 15', subtitle: 'Weight: 10% of final mark' },
            { id: 'a3', text: 'CS301 - Binary Search Tree Benchmark Analysis', status: 'completed', tag: 'Graded: 98/100', subtitle: 'Feedback: Great complexity analysis!' },
          ],
        },
      ],
    },
  },
  {
    id: 'workout-tracker',
    name: 'Workout Tracker',
    category: 'Fitness',
    prompt: 'Workout and fitness tracker dashboard',
    icon: 'Activity',
    description: 'Track daily workouts, calories burned, weekly active minutes, and muscle groups',
    schema: {
      title: 'Fitness & Workout Performance Tracker',
      description: 'Monitor physical activity, workout logs, heart rate zones, and personal records',
      category: 'Fitness',
      components: [
        {
          id: 'card-active-minutes',
          type: 'card',
          title: 'Weekly Active Time',
          value: '280 Mins',
          subtitle: 'Goal: 300 mins/week',
          change: '+45 mins vs last week',
          changeType: 'positive',
          icon: 'Activity',
          variant: 'primary',
        },
        {
          id: 'card-calories',
          type: 'card',
          title: 'Calories Burned Today',
          value: '640 kcal',
          subtitle: 'Target: 600 kcal',
          change: '106% of daily goal',
          changeType: 'positive',
          icon: 'Flame',
          variant: 'warning',
        },
        {
          id: 'card-workouts',
          type: 'card',
          title: 'Workouts Completed',
          value: '5 Sessions',
          subtitle: 'Streak: 4 consecutive days',
          change: 'On track',
          changeType: 'positive',
          icon: 'Zap',
          variant: 'success',
        },
        {
          id: 'card-rest-hr',
          type: 'card',
          title: 'Resting Heart Rate',
          value: '58 bpm',
          subtitle: 'Ideal cardio range',
          change: '-2 bpm improvement',
          changeType: 'positive',
          icon: 'Heart',
          variant: 'purple',
        },
        {
          id: 'chart-workout-calories',
          type: 'chart',
          title: 'Daily Active Calories & Heart Rate Peak',
          chartType: 'line',
          xAxisKey: 'day',
          dataKeys: [
            { key: 'calories', label: 'Calories (kcal)', color: '#f97316' },
            { key: 'avgHR', label: 'Avg Heart Rate (bpm)', color: '#ec4899' },
          ],
          data: [
            { day: 'Mon', calories: 520, avgHR: 132 },
            { day: 'Tue', calories: 680, avgHR: 145 },
            { day: 'Wed', calories: 410, avgHR: 124 },
            { day: 'Thu', calories: 720, avgHR: 152 },
            { day: 'Fri', calories: 590, avgHR: 138 },
            { day: 'Sat', calories: 810, avgHR: 158 },
            { day: 'Sun', calories: 340, avgHR: 118 },
          ],
        },
        {
          id: 'list-recent-workouts',
          type: 'list',
          title: 'Recent Workout Sessions',
          items: [
            { id: 'w1', text: 'Upper Body Hypertrophy & Core', status: 'completed', tag: '55 mins', subtitle: 'Chest Press, Lat Pulldowns, Cable Woodchoppers' },
            { id: 'w2', text: '5K Interval Tempo Run', status: 'completed', tag: '26 mins', subtitle: 'Pace: 5:12/km | Avg HR: 158 bpm' },
            { id: 'w3', text: 'Lower Body Strength & Deadlifts', status: 'completed', tag: '60 mins', subtitle: 'Barbell Deadlifts: PR 140kg x 5 reps' },
          ],
        },
        {
          id: 'form-log-workout',
          type: 'form',
          title: 'Log New Workout',
          description: 'Record today’s exercise routines and notes',
          submitLabel: 'Save Activity',
          fields: [
            { id: 'wf1', name: 'workoutType', label: 'Workout Category', type: 'select', options: ['Weightlifting', 'Running / Cardio', 'HIIT', 'Cycling', 'Yoga / Mobility'], required: true },
            { id: 'wf2', name: 'duration', label: 'Duration (minutes)', type: 'number', placeholder: '45', required: true },
            { id: 'wf3', name: 'intensity', label: 'Perceived Exertion', type: 'select', options: ['Light (RPE 1-3)', 'Moderate (RPE 4-6)', 'Hard (RPE 7-8)', 'Maximum Effort (RPE 9-10)'] },
            { id: 'wf4', name: 'notes', label: 'Key Exercises & Sets', type: 'textarea', placeholder: 'e.g. Squat 100kg 4x8, Leg Extensions 3x12' },
          ],
        },
      ],
    },
  },
  {
    id: 'saas-analytics',
    name: 'SaaS User Growth',
    category: 'Analytics',
    prompt: 'SaaS metrics and subscriber growth analytics dashboard',
    icon: 'TrendingUp',
    description: 'Track churn, LTV, CAC, conversion funnels, and active monthly subscriptions',
    schema: {
      title: 'SaaS Key Metrics & Subscription Growth',
      description: 'Executive overview of Monthly Recurring Revenue, customer churn, and acquisition costs',
      category: 'Analytics',
      components: [
        {
          id: 'card-mrr',
          type: 'card',
          title: 'Monthly Recurring Revenue (MRR)',
          value: '$48,250',
          subtitle: 'ARR: $579,000',
          change: '+12.4% vs last month',
          changeType: 'positive',
          icon: 'DollarSign',
          variant: 'primary',
        },
        {
          id: 'card-churn',
          type: 'card',
          title: 'User Churn Rate',
          value: '1.8%',
          subtitle: 'Industry benchmark: < 2.5%',
          change: '-0.4% improvement',
          changeType: 'positive',
          icon: 'Users',
          variant: 'success',
        },
        {
          id: 'card-cac',
          type: 'card',
          title: 'Customer Acquisition Cost (CAC)',
          value: '$142',
          subtitle: 'LTV:CAC ratio = 4.2x',
          change: '-$8 vs Q1',
          changeType: 'positive',
          icon: 'Target',
          variant: 'default',
        },
        {
          id: 'card-arpu',
          type: 'card',
          title: 'Avg Revenue Per User (ARPU)',
          value: '$89 / mo',
          subtitle: 'Pro tier expansion',
          change: '+$6 growth',
          changeType: 'positive',
          icon: 'Award',
          variant: 'purple',
        },
        {
          id: 'chart-mrr-growth',
          type: 'chart',
          title: 'MRR Growth & New vs Churned Subscriptions',
          chartType: 'bar',
          xAxisKey: 'month',
          dataKeys: [
            { key: 'newMrr', label: 'New MRR ($)', color: '#10b981' },
            { key: 'expansionMrr', label: 'Expansion MRR ($)', color: '#6366f1' },
            { key: 'churnedMrr', label: 'Churned MRR ($)', color: '#ef4444' },
          ],
          data: [
            { month: 'Jan', newMrr: 4200, expansionMrr: 1500, churnedMrr: 800 },
            { month: 'Feb', newMrr: 4800, expansionMrr: 1800, churnedMrr: 750 },
            { month: 'Mar', newMrr: 5100, expansionMrr: 2100, churnedMrr: 900 },
            { month: 'Apr', newMrr: 5900, expansionMrr: 2400, churnedMrr: 650 },
            { month: 'May', newMrr: 6400, expansionMrr: 2800, churnedMrr: 700 },
            { month: 'Jun', newMrr: 7200, expansionMrr: 3100, churnedMrr: 610 },
          ],
        },
        {
          id: 'table-plans',
          type: 'table',
          title: 'Subscription Tier Breakdown',
          columns: ['Plan Tier', 'Active Subscribers', 'Monthly Price', 'Share of Revenue', 'Conversion Rate'],
          rows: [
            { 'Plan Tier': 'Starter', 'Active Subscribers': '340 accounts', 'Monthly Price': '$29', 'Share of Revenue': '20.4%', 'Conversion Rate': '4.2%' },
            { 'Plan Tier': 'Professional', 'Active Subscribers': '285 accounts', 'Monthly Price': '$99', 'Share of Revenue': '58.5%', 'Conversion Rate': '8.6%' },
            { 'Plan Tier': 'Enterprise', 'Active Subscribers': '22 accounts', 'Monthly Price': '$499', 'Share of Revenue': '21.1%', 'Conversion Rate': '14.1%' },
          ],
        },
      ],
    },
  },
];

export function getFallbackSchemaForPrompt(prompt: string): UISchema {
  const lower = prompt.toLowerCase();

  // 1. Single Form / Registration (Prioritized over generic dashboards)
  if (lower.includes('form') || lower.includes('register') || lower.includes('login') || lower.includes('signup')) {
    const isStudent = lower.includes('student');
    const title = isStudent ? 'Student Registration Form' : 'Registration Form';
    const fields = isStudent 
      ? [
          { id: 'f-1', name: 'firstName', label: 'First Name', type: 'text', placeholder: 'Jane', required: true },
          { id: 'f-2', name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Doe', required: true },
          { id: 'f-3', name: 'email', label: 'Student Email', type: 'text', placeholder: 'jane.doe@university.edu', required: true },
          { id: 'f-4', name: 'dob', label: 'Date of Birth', type: 'date', required: true },
          { id: 'f-5', name: 'course', label: 'Course/Major', type: 'select', options: ['Computer Science', 'Business', 'Engineering', 'Arts', 'Science'] },
          { id: 'f-6', name: 'enrollmentTerm', label: 'Enrollment Term', type: 'select', options: ['Fall 2026', 'Spring 2027', 'Summer 2027'] },
        ]
      : [
          { id: 'f-1', name: 'firstName', label: 'First Name', type: 'text', placeholder: 'John', required: true },
          { id: 'f-2', name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Doe', required: true },
          { id: 'f-3', name: 'email', label: 'Email Address', type: 'text', placeholder: 'john@example.com', required: true },
          { id: 'f-4', name: 'password', label: 'Password', type: 'text', placeholder: '••••••••', required: true },
        ];

    return {
      title,
      description: 'A custom interactive form generated based on your request.',
      category: 'Form',
      components: [
        {
          id: 'form-custom-1',
          type: 'form',
          title,
          description: 'Please fill out the details below.',
          submitLabel: 'Submit Registration',
          fields,
        },
      ],
    };
  }

  // 2. Startup Burn Rate / Finance
  if (lower.includes('burn') || lower.includes('expense') || lower.includes('finance') || lower.includes('budget')) {
    return PRESET_TEMPLATES[0].schema;
  }
  // 2. Student Marks / Academic
  if (lower.includes('student') || lower.includes('mark') || lower.includes('grade') || lower.includes('school') || lower.includes('academic') || lower.includes('exam')) {
    return PRESET_TEMPLATES[1].schema;
  }
  // 3. Fitness / Workout
  if (lower.includes('workout') || lower.includes('fitness') || lower.includes('gym') || lower.includes('calorie') || lower.includes('exercise') || lower.includes('run')) {
    return PRESET_TEMPLATES[2].schema;
  }
  // 4. SaaS Analytics
  if (lower.includes('saas') || lower.includes('mrr') || lower.includes('subscriber') || lower.includes('churn')) {
    return PRESET_TEMPLATES[3].schema;
  }

  // 5. E-Commerce / Inventory / Orders
  if (lower.includes('e-commerce') || lower.includes('ecommerce') || lower.includes('store') || lower.includes('shop') || lower.includes('product') || lower.includes('inventory') || lower.includes('order')) {
    return {
      title: 'E-Commerce Store & Order Operations',
      description: 'Real-time sales performance, inventory status, and recent order fulfillment tracking',
      category: 'E-Commerce',
      components: [
        {
          id: 'card-sales',
          type: 'card',
          title: 'Total Revenue Today',
          value: '$8,420',
          subtitle: '142 Orders fulfilled',
          change: '+14.2% vs yesterday',
          changeType: 'positive',
          icon: 'DollarSign',
          variant: 'success',
        },
        {
          id: 'card-conversion',
          type: 'card',
          title: 'Store Conversion Rate',
          value: '3.65%',
          subtitle: '2,310 Unique visits',
          change: '+0.4% conversion uplift',
          changeType: 'positive',
          icon: 'TrendingUp',
          variant: 'primary',
        },
        {
          id: 'card-inventory',
          type: 'card',
          title: 'Low Stock Alerts',
          value: '5 Products',
          subtitle: 'Needs warehouse restock',
          change: '2 items out of stock',
          changeType: 'negative',
          icon: 'AlertCircle',
          variant: 'danger',
        },
        {
          id: 'chart-orders-trend',
          type: 'chart',
          title: 'Daily Orders vs Revenue Growth',
          chartType: 'bar',
          xAxisKey: 'day',
          dataKeys: [
            { key: 'orders', label: 'Order Volume', color: '#6366f1' },
            { key: 'revenue', label: 'Revenue ($)', color: '#10b981' },
          ],
          data: [
            { day: 'Mon', orders: 95, revenue: 5400 },
            { day: 'Tue', orders: 110, revenue: 6800 },
            { day: 'Wed', orders: 130, revenue: 7900 },
            { day: 'Thu', orders: 125, revenue: 7200 },
            { day: 'Fri', orders: 150, revenue: 9100 },
            { day: 'Sat', orders: 180, revenue: 11400 },
          ],
        },
        {
          id: 'table-recent-orders',
          type: 'table',
          title: 'Recent Customer Orders',
          columns: ['Order ID', 'Customer Name', 'Items', 'Total ($)', 'Fulfillment Status'],
          rows: [
            { 'Order ID': '#ORD-8901', 'Customer Name': 'Emma Watson', Items: 'Wireless Headphones', 'Total ($)': 189, 'Fulfillment Status': 'Shipped' },
            { 'Order ID': '#ORD-8902', 'Customer Name': 'James Smith', Items: 'Ergonomic Desk Chair', 'Total ($)': 340, 'Fulfillment Status': 'Processing' },
            { 'Order ID': '#ORD-8903', 'Customer Name': 'Sophia Martinez', Items: 'Mechanical Keyboard', 'Total ($)': 125, 'Fulfillment Status': 'Delivered' },
          ],
        },
        {
          id: 'form-add-product',
          type: 'form',
          title: 'Add New Product Listing',
          submitLabel: 'Publish Product',
          fields: [
            { id: 'p1', name: 'title', label: 'Product Name', type: 'text', placeholder: 'e.g. Noise Cancelling Earbuds', required: true },
            { id: 'p2', name: 'price', label: 'Retail Price ($)', type: 'number', placeholder: '99.99', required: true },
            { id: 'p3', name: 'category', label: 'Category', type: 'select', options: ['Electronics', 'Apparel', 'Home & Kitchen', 'Fitness'] },
            { id: 'p4', name: 'stock', label: 'Initial Inventory Count', type: 'number', placeholder: '50', required: true },
          ],
        },
      ],
    };
  }

  // 6. Project Management / Task / Todo
  if (lower.includes('project') || lower.includes('task') || lower.includes('kanban') || lower.includes('todo') || lower.includes('sprint') || lower.includes('agile')) {
    return {
      title: 'Agile Project & Sprint Management Portal',
      description: 'Track sprint velocity, pending deliverables, team capacity, and open tickets',
      category: 'Project Management',
      components: [
        {
          id: 'card-velocity',
          type: 'card',
          title: 'Sprint Velocity',
          value: '48 Story Pts',
          subtitle: 'Target: 50 pts',
          change: '+6 pts vs previous sprint',
          changeType: 'positive',
          icon: 'Zap',
          variant: 'primary',
        },
        {
          id: 'card-open-bugs',
          type: 'card',
          title: 'Open Critical Bugs',
          value: '2 Issues',
          subtitle: 'High priority blockers',
          change: '-3 resolved today',
          changeType: 'positive',
          icon: 'AlertCircle',
          variant: 'warning',
        },
        {
          id: 'card-completed',
          type: 'card',
          title: 'Tasks Completed',
          value: '84%',
          subtitle: '38 of 45 tasks finished',
          change: 'Sprint ends in 3 days',
          changeType: 'neutral',
          icon: 'CheckCircle',
          variant: 'success',
        },
        {
          id: 'list-sprint-backlog',
          type: 'list',
          title: 'Active Sprint Deliverables',
          items: [
            { id: 't1', text: 'Refactor Auth middleware to support JWT refresh tokens', status: 'completed', tag: 'Backend', subtitle: 'Assigned to Sarah Chen' },
            { id: 't2', text: 'Implement dark mode color tokens in Tailwind theme', status: 'in_progress', tag: 'UI/UX', subtitle: 'Assigned to Alex Rivera' },
            { id: 't3', text: 'Set up automated E2E testing pipeline in GitHub Actions', status: 'pending', tag: 'DevOps', subtitle: 'Assigned to David Miller' },
          ],
        },
        {
          id: 'chart-sprint-burndown',
          type: 'chart',
          title: 'Sprint Burndown Curve',
          chartType: 'line',
          xAxisKey: 'day',
          dataKeys: [
            { key: 'ideal', label: 'Ideal Burndown', color: '#94a3b8' },
            { key: 'actual', label: 'Remaining Hours', color: '#6366f1' },
          ],
          data: [
            { day: 'Day 1', ideal: 100, actual: 100 },
            { day: 'Day 3', ideal: 80, actual: 82 },
            { day: 'Day 5', ideal: 60, actual: 55 },
            { day: 'Day 7', ideal: 40, actual: 38 },
            { day: 'Day 10', ideal: 0, actual: 12 },
          ],
        },
        {
          id: 'form-create-task',
          type: 'form',
          title: 'Create Ticket / Task',
          submitLabel: 'Assign Ticket',
          fields: [
            { id: 'tf1', name: 'summary', label: 'Ticket Summary', type: 'text', placeholder: 'e.g. Fix button hover state contrast', required: true },
            { id: 'tf2', name: 'priority', label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High', 'Blocker'] },
            { id: 'tf3', name: 'storyPoints', label: 'Estimate (Story Points)', type: 'number', placeholder: '3' },
            { id: 'tf4', name: 'description', label: 'Detailed Specs', type: 'textarea', placeholder: 'Acceptance criteria...' },
          ],
        },
      ],
    };
  }

  // 7. Patient / Healthcare / Medical
  if (lower.includes('patient') || lower.includes('health') || lower.includes('medical') || lower.includes('hospital') || lower.includes('doctor') || lower.includes('clinic')) {
    return {
      title: 'Patient Health & Clinical Care Portal',
      description: 'Patient vital stats, upcoming clinical appointments, medication logs, and lab results',
      category: 'Healthcare',
      components: [
        {
          id: 'card-vitals',
          type: 'card',
          title: 'Blood Pressure',
          value: '120/78 mmHg',
          subtitle: 'Normal resting range',
          change: 'Optimal vital sign',
          changeType: 'positive',
          icon: 'Heart',
          variant: 'success',
        },
        {
          id: 'card-heartrate',
          type: 'card',
          title: 'Resting Pulse',
          value: '68 bpm',
          subtitle: 'Measured 1 hr ago',
          change: 'Stable trend',
          changeType: 'neutral',
          icon: 'Activity',
          variant: 'primary',
        },
        {
          id: 'card-appointments',
          type: 'card',
          title: 'Upcoming Consultations',
          value: '2 Scheduled',
          subtitle: 'Next: Dr. Smith (Cardiology)',
          change: 'Aug 14 at 10:00 AM',
          changeType: 'neutral',
          icon: 'Clock',
          variant: 'purple',
        },
        {
          id: 'table-lab-results',
          type: 'table',
          title: 'Recent Laboratory Panels',
          columns: ['Test Marker', 'Measured Value', 'Standard Reference', 'Evaluation'],
          rows: [
            { 'Test Marker': 'Fasting Glucose', 'Measured Value': '92 mg/dL', 'Standard Reference': '70-99 mg/dL', Evaluation: 'Normal' },
            { 'Test Marker': 'Total Cholesterol', 'Measured Value': '185 mg/dL', 'Standard Reference': '< 200 mg/dL', Evaluation: 'Normal' },
            { 'Test Marker': 'Vitamin D (25-OH)', 'Measured Value': '28 ng/mL', 'Standard Reference': '30-100 ng/mL', Evaluation: 'Mild Deficiency' },
          ],
        },
        {
          id: 'list-medications',
          type: 'list',
          title: 'Daily Prescriptions & Dosage',
          items: [
            { id: 'm1', text: 'Atorvastatin 10mg - 1 Tablet daily', status: 'completed', tag: 'Taken Morning', subtitle: 'Refill due in 15 days' },
            { id: 'm2', text: 'Vitamin D3 2000 IU Supplement', status: 'completed', tag: 'Taken Morning', subtitle: 'Take with breakfast' },
            { id: 'm3', text: 'Magnesium Glycinate 200mg', status: 'pending', tag: 'Nightly', subtitle: 'Take before sleep' },
          ],
        },
      ],
    };
  }

  // 8. Default dynamic fallback schema customized to prompt words
  const rawTitle = prompt.trim().replace(/^(create|build|make|generate|design|show)\s+(a|an)?\s*/i, '');
  const titleWords = rawTitle ? rawTitle.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Custom Workspace';

  return {
    title: `${titleWords} Dashboard`,
    description: `Offline-generated interactive UI layout tailored for request: "${prompt}"`,
    category: 'Custom App (Offline)',
    components: [
      {
        id: 'card-offline-1',
        type: 'card',
        title: `${titleWords} Volume`,
        value: '1,420',
        subtitle: 'Active records online',
        change: '+12.5% increase',
        changeType: 'positive',
        icon: 'Layers',
        variant: 'primary',
      },
      {
        id: 'card-offline-2',
        type: 'card',
        title: 'System Efficiency Rate',
        value: '98.4%',
        subtitle: 'Target: 95.0%',
        change: '+1.8% vs average',
        changeType: 'positive',
        icon: 'CheckCircle',
        variant: 'success',
      },
      {
        id: 'card-offline-3',
        type: 'card',
        title: 'Pending Approvals',
        value: '8 Items',
        subtitle: 'Awaiting review',
        change: '2 items pending',
        changeType: 'neutral',
        icon: 'Clock',
        variant: 'warning',
      },
      {
        id: 'chart-offline-1',
        type: 'chart',
        title: `${titleWords} Trailing Activity`,
        chartType: 'area',
        xAxisKey: 'period',
        dataKeys: [
          { key: 'target', label: 'Expected Baseline', color: '#818cf8' },
          { key: 'actual', label: 'Actual Output', color: '#34d399' },
        ],
        data: [
          { period: 'Jan', target: 200, actual: 210 },
          { period: 'Feb', target: 240, actual: 255 },
          { period: 'Mar', target: 280, actual: 290 },
          { period: 'Apr', target: 320, actual: 345 },
          { period: 'May', target: 360, actual: 380 },
        ],
      },
      {
        id: 'table-offline-1',
        type: 'table',
        title: `${titleWords} Core Records`,
        columns: ['Record ID', 'Item Title', 'Category', 'Status', 'Date'],
        rows: [
          { 'Record ID': '#REC-01', 'Item Title': `${titleWords} Entry A`, Category: 'Primary', Status: 'Active', Date: 'Today' },
          { 'Record ID': '#REC-02', 'Item Title': `${titleWords} Entry B`, Category: 'Secondary', Status: 'Completed', Date: 'Yesterday' },
          { 'Record ID': '#REC-03', 'Item Title': `${titleWords} Entry C`, Category: 'Primary', Status: 'In Progress', Date: '3 days ago' },
        ],
      },
      {
        id: 'form-offline-1',
        type: 'form',
        title: `Submit New ${titleWords} Item`,
        description: 'Input details to add a record directly to your local offline workspace',
        submitLabel: 'Save Item',
        fields: [
          { id: 'f-1', name: 'name', label: 'Item Name', type: 'text', placeholder: 'Enter name...', required: true },
          { id: 'f-2', name: 'category', label: 'Category', type: 'select', options: ['Category Alpha', 'Category Beta', 'Category Gamma'] },
          { id: 'f-3', name: 'notes', label: 'Notes & Comments', type: 'textarea', placeholder: 'Add relevant details...' },
        ],
      },
    ],
  };
}

