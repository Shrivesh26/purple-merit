export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const DEFAULT_HOURS = DAYS.map((day, index) => ({
  day,
  enabled: index < 5,
  start: '09:00',
  end: '17:00',
}));

export const DEFAULT_REQUESTS = [
  {
    id: 'req-priya',
    name: 'Priya Sharma',
    initials: 'PS',
    type: '1:1 video call',
    note: 'Would love to talk about building a consistent creator workflow.',
    price: 1500,
    status: 'Pending',
    date: '2026-12-22',
    time: '10:30 AM',
  },
  {
    id: 'req-rahul',
    name: 'Rahul Mehta',
    initials: 'RM',
    type: '1:1 video call',
    note: 'I have a few questions about growing my design channel.',
    price: 1000,
    status: 'Pending',
    date: '2026-12-23',
    time: '02:00 PM',
  },
  {
    id: 'req-karan',
    name: 'Karan Singh',
    initials: 'KS',
    type: '1:1 video call',
    note: 'Looking forward to our strategy session.',
    price: 1200,
    status: 'Upcoming',
    date: '2026-12-24',
    time: '04:30 PM',
  },
];

export const NAV_ITEMS = [
  ['home', 'Home'],
  ['bookings', 'Bookings'],
  ['messages', 'Messages'],
  ['analytics', 'Analytics'],
  ['briefcase', 'Brands & Work'],
  ['automation', 'DM Automation'],
  ['calendar', 'Scheduling Posts'],
  ['wallet', 'Wallet & Earnings'],
  ['learn', 'Learn & Earn'],
];
