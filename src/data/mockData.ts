import { User, Gig, Application, Endorsement } from '../types';

export const mockUsers: User[] = [
  {
    userId: '1',
    displayName: 'Sarah Chen',
    bio: 'Full-stack developer with 5+ years experience. Love building community tools!',
    skills: ['React', 'Node.js', 'Python', 'UI/UX Design'],
    reputationScore: 4.8,
    profileImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    location: 'Downtown'
  },
  {
    userId: '2',
    displayName: 'Marcus Johnson',
    bio: 'Experienced carpenter and handyman. Available for quick fixes and small projects.',
    skills: ['Carpentry', 'Plumbing', 'Electrical', 'Home Repair'],
    reputationScore: 4.9,
    profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    location: 'Midtown'
  },
  {
    userId: '3',
    displayName: 'Emma Rodriguez',
    bio: 'Marketing specialist and content creator. Helping local businesses grow their reach.',
    skills: ['Digital Marketing', 'Content Writing', 'Social Media', 'Photography'],
    reputationScore: 4.6,
    profileImageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    location: 'Westside'
  },
  {
    userId: '4',
    displayName: 'Alex Kim',
    bio: 'Graphic designer and freelance artist. Creating beautiful designs for local community.',
    skills: ['Graphic Design', 'Illustration', 'Branding', 'Print Design'],
    reputationScore: 4.7,
    profileImageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    location: 'Downtown'
  }
];

export const mockGigs: Gig[] = [
  {
    gigId: '1',
    title: 'Website Redesign for Local Cafe',
    description: 'Looking for a web developer to redesign our cafe website. Need modern design with online ordering system.',
    skillRequired: ['React', 'UI/UX Design', 'JavaScript'],
    location: 'Downtown',
    compensation: '$500-800',
    durationType: '1-2 weeks',
    postedByUserId: '2',
    status: 'open',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    applicantCount: 3
  },
  {
    gigId: '2',
    title: 'Kitchen Cabinet Installation',
    description: 'Need help installing new kitchen cabinets. All materials provided, just need skilled carpenter.',
    skillRequired: ['Carpentry', 'Tool Usage'],
    location: 'Midtown',
    compensation: '$300',
    durationType: '1 day',
    postedByUserId: '1',
    status: 'open',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
    applicantCount: 2
  },
  {
    gigId: '3',
    title: 'Social Media Campaign Setup',
    description: 'Small business needs help setting up Instagram and Facebook business pages with initial content strategy.',
    skillRequired: ['Social Media', 'Digital Marketing', 'Content Writing'],
    location: 'Westside',
    compensation: '$200-300',
    durationType: '3-4 days',
    postedByUserId: '4',
    status: 'open',
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
    applicantCount: 5
  },
  {
    gigId: '4',
    title: 'Logo Design for Startup',
    description: 'Tech startup needs a professional logo design. Looking for modern, clean aesthetic that represents innovation.',
    skillRequired: ['Graphic Design', 'Branding', 'Illustration'],
    location: 'Downtown',
    compensation: '$400-600',
    durationType: '1 week',
    postedByUserId: '3',
    status: 'open',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    applicantCount: 7
  },
  {
    gigId: '5',
    title: 'Garden Landscaping Help',
    description: 'Need assistance with backyard landscaping project. Basic gardening skills required.',
    skillRequired: ['Gardening', 'Physical Labor', 'Design'],
    location: 'Eastside',
    compensation: '$150',
    durationType: '1 day',
    postedByUserId: '1',
    status: 'open',
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
    applicantCount: 1
  },
  {
    gigId: '6',
    title: 'Photography for Local Event',
    description: 'Community event needs photographer for 3-hour session. Equipment provided if needed.',
    skillRequired: ['Photography', 'Event Coverage'],
    location: 'Central Park',
    compensation: '$250',
    durationType: '3 hours',
    postedByUserId: '2',
    status: 'open',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    applicantCount: 4
  }
];

export const mockApplications: Application[] = [
  {
    applicationId: '1',
    gigId: '1',
    applicantUserId: '1',
    status: 'pending',
    submittedAt: new Date('2024-01-15'),
    message: 'I have 5+ years of React experience and would love to help redesign your cafe website!'
  },
  {
    applicationId: '2',
    gigId: '2',
    applicantUserId: '2',
    status: 'accepted',
    submittedAt: new Date('2024-01-14'),
    message: 'Experienced carpenter here. I can complete this job efficiently and professionally.'
  }
];

export const mockEndorsements: Endorsement[] = [
  {
    endorsementId: '1',
    endorsedByUserId: '2',
    endorsedUserId: '1',
    skill: 'React',
    comment: 'Sarah delivered an amazing website for our business. Highly recommended!',
    createdAt: new Date('2024-01-10')
  },
  {
    endorsementId: '2',
    endorsedByUserId: '1',
    endorsedUserId: '2',
    skill: 'Carpentry',
    comment: 'Marcus did excellent work on our kitchen cabinets. Professional and reliable.',
    createdAt: new Date('2024-01-08')
  }
];

// Current user for demo purposes
export const currentUser: User = mockUsers[0];