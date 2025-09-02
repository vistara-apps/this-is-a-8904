import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { GigBoard } from './components/GigBoard';
import { ProfileHeader } from './components/ProfileHeader';
import { PostGigForm } from './components/PostGigForm';
import { MessagesList } from './components/MessagesList';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Tag } from './components/ui/Tag';
import { Avatar } from './components/ui/Avatar';
import { mockGigs, mockUsers, currentUser, mockEndorsements } from './data/mockData';
import { usePaymentContext } from './hooks/usePaymentContext';
import { Star, TrendingUp, Users, Briefcase } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [gigs, setGigs] = useState(mockGigs);
  const [applications, setApplications] = useState<string[]>([]);
  const [showPaywall, setShowPaywall] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  
  const { createSession } = usePaymentContext();

  const handleApplyToGig = async (gigId: string) => {
    if (!hasAccess) {
      setShowPaywall(true);
      return;
    }
    
    if (!applications.includes(gigId)) {
      setApplications(prev => [...prev, gigId]);
      // In a real app, this would make an API call
      console.log('Applied to gig:', gigId);
    }
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setHasAccess(true);
      setShowPaywall(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handlePostGig = (gigData: any) => {
    const newGig = {
      gigId: String(gigs.length + 1),
      ...gigData,
      skillRequired: gigData.skills,
      postedByUserId: currentUser.userId,
      status: 'open' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      applicantCount: 0
    };
    
    setGigs(prev => [newGig, ...prev]);
    setActiveTab('home');
  };

  const handleViewGigDetails = (gigId: string) => {
    // In a real app, this would navigate to a detailed view
    console.log('Viewing gig details:', gigId);
  };

  const renderHomeTab = () => (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card variant="elevated" className="bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="text-center py-2">
          <h2 className="heading text-white mb-2">Welcome to LocalConnect!</h2>
          <p className="body text-blue-100">Find local gigs, share skills, and build your community</p>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card variant="default" className="text-center">
          <Briefcase className="w-6 h-6 mx-auto text-primary mb-1" />
          <div className="font-semibold text-lg">{gigs.length}</div>
          <div className="caption text-text-secondary">Active Gigs</div>
        </Card>
        <Card variant="default" className="text-center">
          <Users className="w-6 h-6 mx-auto text-accent mb-1" />
          <div className="font-semibold text-lg">{mockUsers.length}</div>
          <div className="caption text-text-secondary">Members</div>
        </Card>
        <Card variant="default" className="text-center">
          <TrendingUp className="w-6 h-6 mx-auto text-green-500 mb-1" />
          <div className="font-semibold text-lg">95%</div>
          <div className="caption text-text-secondary">Success Rate</div>
        </Card>
      </div>

      {/* Recent Gigs */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="heading">Recent Gigs</h3>
          <Button variant="outline" size="sm" onClick={() => setActiveTab('search')}>
            View All
          </Button>
        </div>
        
        <div className="space-y-4">
          {gigs.slice(0, 3).map((gig) => (
            <div key={gig.gigId} className="relative">
              <Card variant="elevated" className="hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium text-text-primary">{gig.title}</h4>
                    <Tag variant="location">{gig.compensation}</Tag>
                  </div>
                  
                  <p className="body text-text-secondary line-clamp-2">{gig.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      {gig.skillRequired.slice(0, 2).map((skill, index) => (
                        <Tag key={index} variant="skill">{skill}</Tag>
                      ))}
                    </div>
                    <Button size="sm" onClick={() => handleApplyToGig(gig.gigId)}>
                      Apply
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Members */}
      <div>
        <h3 className="heading mb-4">Featured Members</h3>
        <div className="space-y-3">
          {mockUsers.slice(0, 2).map((user) => (
            <Card key={user.userId} variant="default">
              <div className="flex items-center space-x-3">
                <Avatar src={user.profileImageUrl} alt={user.displayName} />
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary">{user.displayName}</h4>
                  <div className="flex items-center space-x-2 text-text-secondary caption">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{user.reputationScore}/5.0</span>
                    <span>•</span>
                    <span>{user.skills[0]}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProfileTab = () => (
    <div className="space-y-6">
      <ProfileHeader user={currentUser} />
      
      {/* Recent Endorsements */}
      <Card variant="elevated">
        <h3 className="heading mb-4">Recent Endorsements</h3>
        <div className="space-y-3">
          {mockEndorsements.map((endorsement) => {
            const endorser = mockUsers.find(u => u.userId === endorsement.endorsedByUserId);
            return (
              <div key={endorsement.endorsementId} className="flex items-start space-x-3">
                <Avatar src={endorser?.profileImageUrl || ''} alt={endorser?.displayName || ''} size="sm" />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{endorser?.displayName}</span>
                    <Tag variant="skill">{endorsement.skill}</Tag>
                  </div>
                  <p className="caption text-text-secondary">{endorsement.comment}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* My Applications */}
      <Card variant="elevated">
        <h3 className="heading mb-4">My Applications</h3>
        {applications.length > 0 ? (
          <div className="space-y-2">
            {applications.map((gigId) => {
              const gig = gigs.find(g => g.gigId === gigId);
              return gig ? (
                <div key={gigId} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <span className="body">{gig.title}</span>
                  <Tag variant="skill">Applied</Tag>
                </div>
              ) : null;
            })}
          </div>
        ) : (
          <p className="body text-text-secondary">No applications yet.</p>
        )}
      </Card>
    </div>
  );

  // Payment Modal
  if (showPaywall) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <Card variant="elevated" className="max-w-md w-full">
          <div className="text-center space-y-4">
            <h3 className="heading">Premium Feature</h3>
            <p className="body text-text-secondary">
              To apply for gigs and access premium features, please complete a small payment of $0.001.
            </p>
            <div className="flex space-x-3">
              <Button onClick={handlePayment} className="flex-1">
                Pay $0.001
              </Button>
              <Button variant="outline" onClick={() => setShowPaywall(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'home' && renderHomeTab()}
      {activeTab === 'search' && (
        <GigBoard
          gigs={gigs}
          onApply={handleApplyToGig}
          onViewDetails={handleViewGigDetails}
        />
      )}
      {activeTab === 'post' && (
        <PostGigForm
          onSubmit={handlePostGig}
          onCancel={() => setActiveTab('home')}
        />
      )}
      {activeTab === 'messages' && <MessagesList />}
      {activeTab === 'profile' && renderProfileTab()}
    </AppShell>
  );
}

export default App;