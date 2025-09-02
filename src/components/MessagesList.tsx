import React, { useState } from 'react';
import { Send, Search } from 'lucide-react';
import { Card } from './ui/Card';
import { Avatar } from './ui/Avatar';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { mockUsers } from '../data/mockData';

interface Message {
  id: string;
  fromUserId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

interface Conversation {
  userId: string;
  lastMessage: Message;
  unreadCount: number;
}

export const MessagesList: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  
  // Mock conversations
  const conversations: Conversation[] = [
    {
      userId: '2',
      lastMessage: {
        id: '1',
        fromUserId: '2',
        content: 'Thanks for applying to the website redesign project. When can we discuss the details?',
        timestamp: new Date('2024-01-15T10:30:00'),
        read: false
      },
      unreadCount: 1
    },
    {
      userId: '3',
      lastMessage: {
        id: '2',
        fromUserId: '1',
        content: 'I would love to help with your social media campaign. I have experience with similar projects.',
        timestamp: new Date('2024-01-14T15:45:00'),
        read: true
      },
      unreadCount: 0
    }
  ];
  
  // Mock messages for selected conversation
  const messages: Message[] = selectedConversation ? [
    {
      id: '1',
      fromUserId: selectedConversation,
      content: 'Thanks for applying to the website redesign project. When can we discuss the details?',
      timestamp: new Date('2024-01-15T10:30:00'),
      read: false
    },
    {
      id: '2',
      fromUserId: '1',
      content: 'Hi! I\'m available this week for a call. What time works best for you?',
      timestamp: new Date('2024-01-15T10:45:00'),
      read: true
    }
  ] : [];
  
  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };
  
  const getUser = (userId: string) => {
    return mockUsers.find(user => user.userId === userId);
  };
  
  if (!selectedConversation) {
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <Input
              placeholder="Search conversations..."
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="space-y-3">
          {conversations.map((conversation) => {
            const user = getUser(conversation.userId);
            if (!user) return null;
            
            return (
              <Card 
                key={conversation.userId}
                variant="default" 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedConversation(conversation.userId)}
              >
                <div className="flex items-center space-x-3">
                  <Avatar src={user.profileImageUrl} alt={user.displayName} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-text-primary truncate">
                        {user.displayName}
                      </h3>
                      <span className="caption text-text-secondary">
                        {conversation.lastMessage.timestamp.toLocaleDateString()}
                      </span>
                    </div>
                    <p className="caption text-text-secondary truncate">
                      {conversation.lastMessage.content}
                    </p>
                  </div>
                  
                  {conversation.unreadCount > 0 && (
                    <div className="bg-accent text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                      {conversation.unreadCount}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
        
        {conversations.length === 0 && (
          <div className="text-center py-8">
            <p className="body text-text-secondary">No conversations yet.</p>
            <p className="caption text-text-secondary">Start by applying to gigs or posting your own!</p>
          </div>
        )}
      </div>
    );
  }
  
  const selectedUser = getUser(selectedConversation);
  
  return (
    <div className="space-y-4">
      {/* Chat Header */}
      <Card variant="default">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSelectedConversation(null)}
            className="text-text-secondary hover:text-text-primary"
          >
            ←
          </button>
          <Avatar src={selectedUser?.profileImageUrl || ''} alt={selectedUser?.displayName || ''} />
          <div>
            <h3 className="font-medium text-text-primary">{selectedUser?.displayName}</h3>
            <p className="caption text-text-secondary">Online</p>
          </div>
        </div>
      </Card>
      
      {/* Messages */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {messages.map((message) => {
          const isOwnMessage = message.fromUserId === '1'; // Current user
          
          return (
            <div
              key={message.id}
              className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  isOwnMessage
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-primary'
                }`}
              >
                <p className="body">{message.content}</p>
                <p className={`text-xs mt-1 ${isOwnMessage ? 'text-blue-100' : 'text-text-secondary'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Message Input */}
      <Card variant="default">
        <div className="flex space-x-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage((e.target as HTMLInputElement).value)}
            placeholder="Type a message..."
            className="flex-1"
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
};