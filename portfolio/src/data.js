// Single source of truth for portfolio content. Taken from the resume.
// LinkedIn / GitHub URLs were NOT embedded in the resume file: paste yours below.

export const profile = {
  name: 'Vasudha Dhaigude',
  firstName: 'Vasudha',
  role: 'Aspiring Data Analyst',
  location: 'Pune, Maharashtra, India',
  email: 'vasudhadhaigude14@gmail.com',
  phone: '+91 9373624772',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  github: '', // e.g. 'https://github.com/your-handle'
  resume: '/Vasudha_Dhaigude_Resume.docx', // swap for a PDF in /public when ready
  headline: 'Turning Raw Data Into Meaningful Insights.',
  tagline: 'Exploring Data. Discovering Patterns. Creating Impact.',
  intro:
    "I'm Vasudha, an aspiring Data Analyst passionate about transforming raw data into meaningful insights through Python, SQL, Power BI, and data visualization.",
  summary:
    'A strong foundation in Python programming, data preprocessing and statistical analysis, with hands-on experience in data cleaning, exploratory data analysis, data visualization and business intelligence using Python, SQL, Pandas and NumPy.',
}

export const skillGroups = [
  { title: 'Programming', items: ['Python', 'SQL'] },
  { title: 'Data Analysis', items: ['Excel', 'Pandas', 'NumPy', 'Scikit-learn'] },
  { title: 'Data Visualization', items: ['Power BI', 'Matplotlib', 'Seaborn', 'Plotly'] },
  { title: 'Database', items: ['MySQL', 'Database Design'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Jupyter Notebook'] },
]

export const competencies = [
  'Exploratory Data Analysis',
  'Data Cleaning',
  'Data Preprocessing',
  'Problem-Solving',
  'Business Analytics',
]

export const projects = [
  {
    id: 'fraud',
    no: '01',
    title: 'Fraud Transaction Pattern Detection',
    tech: ['Power BI', 'DAX', 'Power Query'],
    blurb:
      'An interactive dashboard to analyze transaction patterns and identify characteristics associated with fraud-labeled transactions.',
    points: [
      'Interactive dashboard development',
      'Fraud rate analysis',
      'Transaction amount analysis',
      'KPI creation',
      'Transaction pattern analysis',
      'Interactive filters for investigation',
    ],
    github: '', // add repo URL
  },
  {
    id: 'analytics',
    no: '02',
    title: 'Data Analytics Project',
    tech: ['Power BI', 'Excel', 'SQL', 'Python'],
    blurb:
      'A comprehensive analytics project made of three connected case studies, from who the customers are, to what drives revenue, to how visitors move through the funnel.',
    cases: [
      {
        title: 'Customer Behavior Analysis',
        text: 'Analyzed purchasing patterns and customer segmentation using data visualization.',
      },
      {
        title: 'Sales Performance Analysis',
        text: 'Evaluated sales metrics and identified revenue drivers.',
      },
      {
        title: 'Website Traffic Analysis',
        text: 'Optimized conversion funnels and user journey mapping using Power BI dashboards.',
      },
    ],
    github: '',
  },
  {
    id: 'employee',
    no: '03',
    title: 'Employee Productivity Dashboard',
    tech: ['Power BI', 'DAX', 'Power Query'],
    blurb:
      'A dashboard to analyze employee productivity, working hours, task completion and performance ratings.',
    points: [
      'Employee productivity analysis',
      'Working hours and task completion',
      'Performance ratings',
      'Department-wise visualizations',
      'Filters by department, job role and location',
    ],
    github: '',
  },
]

export const education = [
  {
    degree: 'B.E. in Computer Engineering',
    school: 'Savitribai Phule Pune University',
    years: '2023 – 2027',
    current: true,
  },
  { degree: 'HSC – Science', school: 'Shrishantadurga Higher Secondary School, Bicholim, Goa' },
  { degree: 'SSC', school: 'Ideal High School, Piligao, Goa' },
]

export const certifications = [
  {
    title: 'Deloitte Data Analytics Job Simulation',
    text: 'Completed hands-on case studies in data analysis and visualization.',
  },
  { title: 'AWS Tech Camp by EduSkills', text: 'Cloud fundamentals and data services.' },
  { title: 'Zensar SheInspires Hackathon', text: 'Participant.' },
]
