import {
  LayoutDashboard,
  Target,
  Map,
  Briefcase,
  FileText,
  KanbanSquare,
  MessageSquare,
  UserCircle,
  Sparkles,
  TrendingUp,
  BookOpen,
  CheckCircle2,
} from 'lucide-react'

export const currentUser = {
  name: 'Ananya Rao',
  firstName: 'Ananya',
  email: 'ananya.rao@email.com',
  role: 'B.Tech CSE Student',
  college: 'NIT Karnataka',
  gradYear: '2026',
  location: 'Bengaluru, India',
  targetRole: 'Software Developer',
  avatar: '',
  bio: 'Final-year computer science student passionate about building useful products. Currently focused on DSA, backend development, and landing a great SDE role.',
}

export const navItems = [
  { label: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard },
  { label: 'Career Assessment', href: '/app/assessment', icon: Target },
  { label: 'Career Roadmap', href: '/app/roadmap', icon: Map },
  { label: 'Job Recommendations', href: '/app/jobs', icon: Briefcase },
  { label: 'Resume Analyzer', href: '/app/resume', icon: FileText },
  { label: 'Application Tracker', href: '/app/tracker', icon: KanbanSquare },
  { label: 'AI Career Coach', href: '/app/chatbot', icon: MessageSquare },
  { label: 'Profile & Settings', href: '/app/profile', icon: UserCircle },
]

export const stats = [
  { label: 'Career Readiness', value: '72%', change: '+6% this month', trend: 'up' as const, icon: Sparkles, color: 'indigo' as const },
  { label: 'Skills Mastered', value: '14', change: '3 in progress', trend: 'up' as const, icon: CheckCircle2, color: 'violet' as const },
  { label: 'Job Matches', value: '28', change: '5 new this week', trend: 'up' as const, icon: Briefcase, color: 'blue' as const },
  { label: 'Applications', value: '12', change: '2 interviews', trend: 'neutral' as const, icon: TrendingUp, color: 'emerald' as const },
]

export const readinessBreakdown = [
  { name: 'Technical Skills', score: 76 },
  { name: 'Projects', score: 68 },
  { name: 'Aptitude', score: 81 },
  { name: 'Communication', score: 64 },
  { name: 'Resume Quality', score: 70 },
]

export const skillRadar = [
  { skill: 'DSA', current: 45, target: 85 },
  { skill: 'SQL', current: 40, target: 80 },
  { skill: 'Python', current: 78, target: 75 },
  { skill: 'System Design', current: 30, target: 65 },
  { skill: 'Communication', current: 55, target: 70 },
  { skill: 'Web Dev', current: 72, target: 75 },
]

export const weeklyActivity = [
  { day: 'Mon', hours: 2.5, tasks: 4 },
  { day: 'Tue', hours: 3, tasks: 5 },
  { day: 'Wed', hours: 1.5, tasks: 2 },
  { day: 'Thu', hours: 4, tasks: 6 },
  { day: 'Fri', hours: 2, tasks: 3 },
  { day: 'Sat', hours: 3.5, tasks: 5 },
  { day: 'Sun', hours: 1, tasks: 1 },
]

export const upcomingTasks = [
  { id: 1, title: 'Solve 5 DSA array problems', type: 'Practice', due: 'Today', done: false, priority: 'high' as const },
  { id: 2, title: 'Complete SQL joins module', type: 'Course', due: 'Today', done: true, priority: 'high' as const },
  { id: 3, title: 'Update resume project section', type: 'Resume', due: 'Tomorrow', done: false, priority: 'medium' as const },
  { id: 4, title: 'Mock interview: behavioral round', type: 'Interview', due: 'Apr 12', done: false, priority: 'medium' as const },
  { id: 5, title: 'Read System Design basics ch. 2', type: 'Reading', due: 'Apr 13', done: false, priority: 'low' as const },
]

export const recommendedJobs = [
  {
    id: 'j1',
    title: 'Software Development Engineer - I',
    company: 'Razorpay',
    logo: 'R',
    location: 'Bengaluru, India',
    type: 'Full-time',
    workMode: 'Hybrid',
    salary: '₹12–18 LPA',
    posted: '2 days ago',
    match: 92,
    skills: ['Python', 'DSA', 'SQL', 'REST APIs'],
    description: 'Build reliable payment systems used by millions. Work with a high-performing engineering team on real-world scale problems.',
    experience: '0-1 years',
  },
  {
    id: 'j2',
    title: 'Frontend Engineer',
    company: 'Freshworks',
    logo: 'F',
    location: 'Chennai, India',
    type: 'Full-time',
    workMode: 'On-site',
    salary: '₹10–16 LPA',
    posted: '1 day ago',
    match: 88,
    skills: ['React', 'JavaScript', 'HTML/CSS', 'TypeScript'],
    description: 'Craft delightful user interfaces for a global SaaS product. Collaborate closely with design and product teams.',
    experience: '0-2 years',
  },
  {
    id: 'j3',
    title: 'Graduate Engineer Trainee',
    company: 'TCS Digital',
    logo: 'T',
    location: 'Hyderabad, India',
    type: 'Full-time',
    workMode: 'On-site',
    salary: '₹7–9 LPA',
    posted: '3 days ago',
    match: 85,
    skills: ['Java', 'SQL', 'Problem Solving', 'OOP'],
    description: 'Join TCS Digital to work on cutting-edge transformation projects for global clients.',
    experience: 'Fresher',
  },
  {
    id: 'j4',
    title: 'Backend Developer Intern',
    company: 'Zoho',
    logo: 'Z',
    location: 'Coimbatore, India',
    type: 'Internship',
    workMode: 'On-site',
    salary: '₹25k–40k/month',
    posted: '5 days ago',
    match: 81,
    skills: ['Java', 'SQL', 'APIs', 'Linux'],
    description: 'Build backend services for Zoho products. Great learning environment with strong engineering culture.',
    experience: 'Fresher',
  },
  {
    id: 'j5',
    title: 'Data Analyst',
    company: 'Swiggy',
    logo: 'S',
    location: 'Bengaluru, India',
    type: 'Full-time',
    workMode: 'Hybrid',
    salary: '₹9–14 LPA',
    posted: '1 week ago',
    match: 74,
    skills: ['Python', 'SQL', 'Excel', 'Data Visualization'],
    description: 'Turn data into insights that drive business decisions for one of India’s largest consumer platforms.',
    experience: '0-2 years',
  },
  {
    id: 'j6',
    title: 'Associate Product Engineer',
    company: 'DeltaX',
    logo: 'D',
    location: 'Pune, India',
    type: 'Full-time',
    workMode: 'Remote',
    salary: '₹7–10 LPA',
    posted: '4 days ago',
    match: 79,
    skills: ['JavaScript', 'SQL', 'Problem Solving', 'Git'],
    description: 'Work on ad-tech products with real impact. Solve interesting engineering and data problems.',
    experience: '0-1 years',
  },
]

export const roadmapPhases = [
  {
    id: 'p1',
    title: 'Foundation Strengthening',
    duration: 'Weeks 1-2',
    status: 'completed' as const,
    description: 'Solidify programming fundamentals and core CS concepts.',
    tasks: [
      { id: 't1', title: 'Python fundamentals refresher', kind: 'Course', done: true },
      { id: 't2', title: 'OOP concepts & practice', kind: 'Practice', done: true },
      { id: 't3', title: 'Git & GitHub workflow', kind: 'Course', done: true },
    ],
  },
  {
    id: 'p2',
    title: 'DSA & Problem Solving',
    duration: 'Weeks 3-6',
    status: 'in-progress' as const,
    description: 'Build strong problem-solving skills for technical interviews.',
    tasks: [
      { id: 't4', title: 'Arrays, strings & hashing', kind: 'Course', done: true },
      { id: 't5', title: 'Trees, graphs & recursion', kind: 'Course', done: false },
      { id: 't6', title: 'Solve 60 curated LeetCode problems', kind: 'Practice', done: false },
      { id: 't7', title: 'Weekly mock coding test', kind: 'Assessment', done: false },
    ],
  },
  {
    id: 'p3',
    title: 'SQL & Backend Basics',
    duration: 'Weeks 7-8',
    status: 'upcoming' as const,
    description: 'Learn to work with databases and build simple backend services.',
    tasks: [
      { id: 't8', title: 'SQL fundamentals & joins', kind: 'Course', done: false },
      { id: 't9', title: 'Build a Student DB project', kind: 'Project', done: false },
      { id: 't10', title: 'REST API basics with Node/Python', kind: 'Course', done: false },
    ],
  },
  {
    id: 'p4',
    title: 'Projects & Portfolio',
    duration: 'Weeks 9-10',
    status: 'upcoming' as const,
    description: 'Build portfolio-ready projects that demonstrate real skills.',
    tasks: [
      { id: 't11', title: 'Build a full-stack placement tracker app', kind: 'Project', done: false },
      { id: 't12', title: 'Deploy project & write README', kind: 'Project', done: false },
      { id: 't13', title: 'Polish GitHub profile', kind: 'Portfolio', done: false },
    ],
  },
  {
    id: 'p5',
    title: 'Interview Readiness',
    duration: 'Weeks 11-12',
    status: 'upcoming' as const,
    description: 'Prepare for technical, aptitude, and HR interview rounds.',
    tasks: [
      { id: 't14', title: 'Aptitude & reasoning practice', kind: 'Practice', done: false },
      { id: 't15', title: 'Mock HR & behavioral interviews', kind: 'Interview', done: false },
      { id: 't16', title: 'Resume final review & applications', kind: 'Career', done: false },
    ],
  },
]

export const applications = [
  { id: 'a1', company: 'Razorpay', role: 'SDE-1', logo: 'R', appliedDate: '2026-04-01', status: 'interview' as const, match: 92, location: 'Bengaluru' },
  { id: 'a2', company: 'Freshworks', role: 'Frontend Engineer', logo: 'F', appliedDate: '2026-04-02', status: 'applied' as const, match: 88, location: 'Chennai' },
  { id: 'a3', company: 'Zoho', role: 'Backend Intern', logo: 'Z', appliedDate: '2026-03-28', status: 'offer' as const, match: 81, location: 'Coimbatore' },
  { id: 'a4', company: 'TCS Digital', role: 'Graduate Engineer', logo: 'T', appliedDate: '2026-03-25', status: 'applied' as const, match: 85, location: 'Hyderabad' },
  { id: 'a5', company: 'Swiggy', role: 'Data Analyst', logo: 'S', appliedDate: '2026-03-20', status: 'rejected' as const, match: 74, location: 'Bengaluru' },
  { id: 'a6', company: 'DeltaX', role: 'Associate Product Engineer', logo: 'D', appliedDate: '2026-04-05', status: 'saved' as const, match: 79, location: 'Pune' },
  { id: 'a7', company: 'Atlassian', role: 'Junior Developer', logo: 'A', appliedDate: '2026-04-06', status: 'saved' as const, match: 76, location: 'Bengaluru' },
  { id: 'a8', company: 'PhonePe', role: 'Software Engineer', logo: 'P', appliedDate: '2026-03-30', status: 'interview' as const, match: 90, location: 'Bengaluru' },
]

export const assessmentQuestions = [
  {
    id: 1,
    category: 'Technical',
    question: 'How comfortable are you with Data Structures like arrays, trees, and graphs?',
    options: [
      { label: 'I can solve complex problems confidently', score: 4 },
      { label: 'I understand basics and can solve easy/medium problems', score: 3 },
      { label: 'I know the concepts but need more practice', score: 2 },
      { label: 'I am just getting started', score: 1 },
    ],
  },
  {
    id: 2,
    category: 'Technical',
    question: 'How would you rate your SQL and database skills?',
    options: [
      { label: 'I can design schemas and write complex queries', score: 4 },
      { label: 'I can write basic queries and joins', score: 3 },
      { label: 'I understand theory but lack hands-on practice', score: 2 },
      { label: 'I have little to no SQL experience', score: 1 },
    ],
  },
  {
    id: 3,
    category: 'Projects',
    question: 'How many projects have you built that you can confidently explain in an interview?',
    options: [
      { label: '3 or more solid projects', score: 4 },
      { label: '2 projects', score: 3 },
      { label: '1 project', score: 2 },
      { label: 'None yet', score: 1 },
    ],
  },
  {
    id: 4,
    category: 'Aptitude',
    question: 'How comfortable are you with quantitative and logical reasoning problems?',
    options: [
      { label: 'Very comfortable, I practice regularly', score: 4 },
      { label: 'Fairly comfortable with most topics', score: 3 },
      { label: 'I struggle with some topics', score: 2 },
      { label: 'I need to start from basics', score: 1 },
    ],
  },
  {
    id: 5,
    category: 'Communication',
    question: 'How confident are you in explaining your projects and answering HR questions?',
    options: [
      { label: 'Very confident and well-practiced', score: 4 },
      { label: 'Somewhat confident but need practice', score: 3 },
      { label: 'I get nervous and struggle to articulate', score: 2 },
      { label: 'I have not practiced interview communication', score: 1 },
    ],
  },
  {
    id: 6,
    category: 'Career Clarity',
    question: 'How clear are you about your target role and career path?',
    options: [
      { label: 'Very clear, I know exactly what I want', score: 4 },
      { label: 'Mostly clear with a few doubts', score: 3 },
      { label: 'I am exploring a few options', score: 2 },
      { label: 'I am unsure where to start', score: 1 },
    ],
  },
]

export const resumeAnalysis = {
  overallScore: 74,
  atsScore: 68,
  sections: [
    { name: 'Contact & Header', score: 95, status: 'good' as const, feedback: 'Clear and complete. LinkedIn and GitHub links are present.' },
    { name: 'Summary / Objective', score: 60, status: 'warning' as const, feedback: 'Too generic. Tailor it to your target SDE role with specific strengths.' },
    { name: 'Skills', score: 78, status: 'good' as const, feedback: 'Good coverage. Add SQL proficiency level and mention tools like Git explicitly.' },
    { name: 'Projects', score: 72, status: 'warning' as const, feedback: 'Add measurable impact and tech stack details for each project.' },
    { name: 'Education', score: 90, status: 'good' as const, feedback: 'Well formatted with relevant coursework.' },
    { name: 'Keywords (ATS)', score: 62, status: 'warning' as const, feedback: 'Missing keywords like "REST APIs", "Agile", "CI/CD", "unit testing".' },
  ],
  keywordsFound: ['Python', 'Java', 'JavaScript', 'React', 'Git', 'OOP', 'HTML', 'CSS', 'MySQL'],
  keywordsMissing: ['REST APIs', 'Data Structures', 'Algorithms', 'System Design', 'Agile', 'CI/CD', 'Docker', 'Unit Testing'],
}

export const notifications = [
  { id: 1, title: 'New job match', message: 'Razorpay SDE-1 is a 92% match for your profile.', time: '10m ago', unread: true },
  { id: 2, title: 'Roadmap reminder', message: 'You have 2 tasks due today. Keep your streak going!', time: '1h ago', unread: true },
  { id: 3, title: 'Application update', message: 'Zoho moved your application to "Offer" stage.', time: 'Yesterday', unread: false },
]
