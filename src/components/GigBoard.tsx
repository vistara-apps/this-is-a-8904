import React, { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { Gig } from '../types';
import { GigCard } from './GigCard';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Tag } from './ui/Tag';

interface GigBoardProps {
  gigs: Gig[];
  onApply: (gigId: string) => void;
  onViewDetails: (gigId: string) => void;
}

export const GigBoard: React.FC<GigBoardProps> = ({ 
  gigs, 
  onApply, 
  onViewDetails 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  // Extract unique skills and locations
  const allSkills = Array.from(new Set(gigs.flatMap(gig => gig.skillRequired)));
  const allLocations = Array.from(new Set(gigs.map(gig => gig.location)));
  
  // Filter gigs based on search and filters
  const filteredGigs = gigs.filter(gig => {
    const matchesSearch = gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gig.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill = !selectedSkill || gig.skillRequired.includes(selectedSkill);
    const matchesLocation = !selectedLocation || gig.location === selectedLocation;
    
    return matchesSearch && matchesSkill && matchesLocation;
  });
  
  const clearFilters = () => {
    setSelectedSkill('');
    setSelectedLocation('');
    setSearchTerm('');
  };
  
  return (
    <div className="space-y-4">
      {/* Search and Filter Header */}
      <div className="space-y-3">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <Input
              placeholder="Search gigs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm((e.target as HTMLInputElement).value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center"
          >
            <Filter className="w-4 h-4 mr-1" />
            Filters
          </Button>
        </div>
        
        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-surface p-4 rounded-lg border space-y-3">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Skills
              </label>
              <div className="flex flex-wrap gap-2">
                {allSkills.slice(0, 8).map((skill) => (
                  <button
                    key={skill}
                    onClick={() => setSelectedSkill(selectedSkill === skill ? '' : skill)}
                    className={`px-3 py-1 rounded-sm text-xs transition-colors ${
                      selectedSkill === skill
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Location
              </label>
              <div className="flex flex-wrap gap-2">
                {allLocations.map((location) => (
                  <button
                    key={location}
                    onClick={() => setSelectedLocation(selectedLocation === location ? '' : location)}
                    className={`px-3 py-1 rounded-sm text-xs transition-colors ${
                      selectedLocation === location
                        ? 'bg-accent text-white'
                        : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                    }`}
                  >
                    {location}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between">
              <span className="caption text-text-secondary">
                {filteredGigs.length} of {gigs.length} gigs
              </span>
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear All
              </Button>
            </div>
          </div>
        )}
        
        {/* Active Filters */}
        {(selectedSkill || selectedLocation) && (
          <div className="flex flex-wrap gap-2">
            {selectedSkill && (
              <Tag variant="skill">
                {selectedSkill}
                <button
                  onClick={() => setSelectedSkill('')}
                  className="ml-1 text-primary hover:text-primary/80"
                >
                  ×
                </button>
              </Tag>
            )}
            {selectedLocation && (
              <Tag variant="location">
                {selectedLocation}
                <button
                  onClick={() => setSelectedLocation('')}
                  className="ml-1 text-accent hover:text-accent/80"
                >
                  ×
                </button>
              </Tag>
            )}
          </div>
        )}
      </div>
      
      {/* Gig List */}
      <div className="space-y-4">
        {filteredGigs.length > 0 ? (
          filteredGigs.map((gig) => (
            <GigCard
              key={gig.gigId}
              gig={gig}
              onApply={onApply}
              onViewDetails={onViewDetails}
            />
          ))
        ) : (
          <div className="text-center py-8">
            <p className="body text-text-secondary">No gigs match your current filters.</p>
            <Button variant="outline" onClick={clearFilters} className="mt-2">
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};