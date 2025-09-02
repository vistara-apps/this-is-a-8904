export interface User {
  userId: string;
  fid?: string;
  walletAddress?: string;
  displayName: string;
  bio: string;
  skills: string[];
  reputationScore: number;
  profileImageUrl: string;
  location: string;
}

export interface Gig {
  gigId: string;
  title: string;
  description: string;
  skillRequired: string[];
  location: string;
  compensation: string;
  durationType: string;
  postedByUserId: string;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  applicantCount?: number;
}

export interface Application {
  applicationId: string;
  gigId: string;
  applicantUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  submittedAt: Date;
  message?: string;
}

export interface Collaboration {
  collaborationId: string;
  gigId: string;
  user1Id: string;
  user2Id: string;
  status: 'active' | 'completed' | 'cancelled';
  startedAt: Date;
  completedAt?: Date;
}

export interface Endorsement {
  endorsementId: string;
  endorsedByUserId: string;
  endorsedUserId: string;
  skill: string;
  comment: string;
  createdAt: Date;
}

export interface Message {
  messageId: string;
  fromUserId: string;
  toUserId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}