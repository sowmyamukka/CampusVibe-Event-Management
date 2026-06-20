// Mock data for the College Event Management Portal

export const EVENTS = [
  {
    id: 1,
    name: 'TechHack 2026 — National Level Hackathon',
    category: 'Hackathons',
    description: 'A 36-hour national level hackathon where participants build innovative solutions for real-world problems. Teams of 2-4 can compete across tracks including AI/ML, Web3, HealthTech, and Sustainability. Exciting prizes worth ₹2,00,000 including internship opportunities with leading tech companies.',
    organizer: 'Computer Science Department',
    venue: 'Innovation Lab, Block C',
    date: '2026-07-10',
    time: '09:00 AM',
    seats: 200,
    registered: 156,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    status: 'upcoming'
  },
  {
    id: 2,
    name: 'Annual Cultural Fest — Dhwani 2026',
    category: 'Cultural',
    description: 'The flagship cultural extravaganza featuring music, dance, drama, fashion show, and art competitions. Three days of non-stop entertainment with celebrity performances and inter-college competitions. Open to all departments.',
    organizer: 'Cultural Committee',
    venue: 'Main Auditorium',
    date: '2026-07-20',
    time: '10:00 AM',
    seats: 500,
    registered: 423,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    status: 'upcoming'
  },
  {
    id: 3,
    name: 'AI & Machine Learning Workshop',
    category: 'Education',
    description: 'Hands-on workshop on building ML models using Python, TensorFlow, and scikit-learn. Learn from industry experts about neural networks, NLP, and computer vision. Certificate of completion provided. Bring your own laptop.',
    organizer: 'AI Club',
    venue: 'Seminar Hall 2, Block A',
    date: '2026-07-05',
    time: '02:00 PM',
    seats: 80,
    registered: 72,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
    status: 'upcoming'
  },
  {
    id: 4,
    name: 'Inter-College Cricket Tournament',
    category: 'Sports',
    description: 'Annual inter-college cricket tournament with teams from 16 colleges competing in T20 format. Professional umpiring, live scoring, and trophies for winners and runners-up. Food stalls and entertainment throughout the event.',
    organizer: 'Sports Committee',
    venue: 'College Cricket Ground',
    date: '2026-08-01',
    time: '08:00 AM',
    seats: 300,
    registered: 210,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
    status: 'upcoming'
  },
  {
    id: 5,
    name: 'Entrepreneurship Summit 2026',
    category: 'Seminars',
    description: 'A two-day summit featuring talks from successful entrepreneurs, startup pitch competitions, networking sessions, and panel discussions on emerging business trends. Perfect for aspiring entrepreneurs and business students.',
    organizer: 'E-Cell',
    venue: 'Conference Hall, Admin Block',
    date: '2026-07-15',
    time: '09:30 AM',
    seats: 150,
    registered: 98,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    status: 'upcoming'
  },
  {
    id: 6,
    name: 'Web Development Bootcamp',
    category: 'Education',
    description: 'Intensive 2-day bootcamp covering React, Node.js, and MongoDB. Build a full-stack application from scratch. Industry mentors will guide participants through real-world project development.',
    organizer: 'Coding Club',
    venue: 'Computer Lab 3, Block B',
    date: '2026-07-25',
    time: '10:00 AM',
    seats: 60,
    registered: 58,
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    status: 'upcoming'
  },
  {
    id: 7,
    name: 'Badminton Championship',
    category: 'Sports',
    description: 'Annual badminton championship featuring singles and doubles categories. Open to all students. Professional courts, certified referees, and exciting prizes for top performers.',
    organizer: 'Sports Committee',
    venue: 'Indoor Sports Complex',
    date: '2026-08-10',
    time: '09:00 AM',
    seats: 100,
    registered: 45,
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
    status: 'upcoming'
  },
  {
    id: 8,
    name: 'Photography & Film Making Contest',
    category: 'Cultural',
    description: 'Showcase your creative vision through photography and short films. Themes will be revealed on the event day. Top entries will be exhibited in the campus gallery. Professional judges from the media industry.',
    organizer: 'Media Club',
    venue: 'Art Gallery, Block D',
    date: '2026-07-30',
    time: '11:00 AM',
    seats: 120,
    registered: 67,
    image: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80',
    status: 'upcoming'
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Events', icon: '🎪', description: 'Browse all events', color: '#6366f1' },
  { id: 'Education', name: 'Education', icon: '📚', description: 'Workshops & bootcamps', color: '#3b82f6' },
  { id: 'Sports', name: 'Sports', icon: '🏆', description: 'Tournaments & matches', color: '#22c55e' },
  { id: 'Cultural', name: 'Cultural', icon: '🎭', description: 'Fests & performances', color: '#ec4899' },
  { id: 'Hackathons', name: 'Hackathons', icon: '💻', description: 'Code & innovate', color: '#f59e0b' },
  { id: 'Seminars', name: 'Seminars', icon: '🎤', description: 'Talks & summits', color: '#8b5cf6' }
];

export const REGISTRATION_HISTORY = [
  { id: 1, event: 'TechHack 2026', date: '2026-07-10', status: 'Registered', ticketId: 'TH26-0042' },
  { id: 2, event: 'AI & ML Workshop', date: '2026-07-05', status: 'Registered', ticketId: 'AI26-0018' },
  { id: 3, event: 'Annual Cultural Fest', date: '2026-07-20', status: 'Pending', ticketId: 'CF26-0156' },
  { id: 4, event: 'Cricket Tournament', date: '2026-08-01', status: 'Registered', ticketId: 'CT26-0089' },
  { id: 5, event: 'Web Dev Bootcamp', date: '2026-07-25', status: 'Completed', ticketId: 'WB26-0033' }
];

export const CERTIFICATES = [
  {
    id: 1,
    event: 'TechHack 2025',
    type: 'Winner',
    date: '2025-12-15',
    icon: '🏆'
  },
  {
    id: 2,
    event: 'AI Workshop Series',
    type: 'Participation',
    date: '2025-11-20',
    icon: '📜'
  },
  {
    id: 3,
    event: 'Annual Cultural Fest 2025',
    type: 'Participation',
    date: '2025-10-10',
    icon: '📜'
  },
  {
    id: 4,
    event: 'Inter-College Cricket',
    type: 'Winner',
    date: '2025-09-05',
    icon: '🏆'
  }
];

export const ORGANIZER_STATS = {
  totalEvents: 12,
  totalRegistrations: 1847,
  certificatesIssued: 523,
  upcomingEvents: 5
};

export const REGISTERED_STUDENTS = [
  { name: 'Arjun Sharma', rollNo: 'CS21001', department: 'Computer Science', year: '3rd' },
  { name: 'Priya Patel', rollNo: 'EC21045', department: 'Electronics', year: '3rd' },
  { name: 'Rahul Verma', rollNo: 'ME21023', department: 'Mechanical', year: '3rd' },
  { name: 'Sneha Gupta', rollNo: 'IT21012', department: 'Information Technology', year: '3rd' },
  { name: 'Amit Kumar', rollNo: 'CS21089', department: 'Computer Science', year: '3rd' },
  { name: 'Neha Singh', rollNo: 'EE21034', department: 'Electrical', year: '3rd' },
  { name: 'Vivek Joshi', rollNo: 'CS21056', department: 'Computer Science', year: '2nd' },
  { name: 'Kavya Reddy', rollNo: 'IT21078', department: 'Information Technology', year: '2nd' }
];

export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Electrical',
  'Mechanical',
  'Civil',
  'Chemical',
  'Biomedical'
];
export const YEARS = [
  {
    label: "1st Year",
    value: 1,
  },
  {
    label: "2nd Year",
    value: 2,
  },
  {
    label: "3rd Year",
    value: 3,
  },
  {
    label: "4th Year",
    value: 4,
  },
];