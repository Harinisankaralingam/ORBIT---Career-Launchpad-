export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer Received', 'Rejected', 'Withdrawn'];
export const TYPES = ['Full-time', 'Part-time', 'Internship', 'Remote', 'Contract'];
export const COLORS = ['#52D9E8', '#9A7BFF', '#FFB54A', '#C5F45B', '#FF6B7A', '#9A9DA8'];
export const day = d => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';
