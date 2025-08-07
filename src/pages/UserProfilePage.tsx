import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

// Generated uniquely for: "make a user profile page"
// Response ID: g9rxk
// Timestamp: 2025-08-07T10:47:38.286Z
// Unique Profile ID: d02e4v

interface UserProfileProps {
  user?: {
    name: string;
    email: string;
    avatar?: string;
    bio?: string;
    location?: string;
    joinedDate?: string;
  };
}

export const UserProfilePage: React.FC<UserProfileProps> = ({ 
  user = {
    name: "Profile User d02e4v",
    email: "userd02e4v@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    bio: "Generated profile for: make a user profile page | Unique ID: d02e4v",
    location: "Generated Location d02e4v",
    joinedDate: "8/7/2025"
  }
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(user);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-8">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={profileData.avatar} alt={profileData.name} />
                  <AvatarFallback className="text-2xl">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h1 className="text-3xl font-bold text-foreground">{profileData.name}</h1>
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant={isEditing ? "default" : "outline"}
                  >
                    {isEditing ? 'Save Changes' : 'Edit Profile'}
                  </Button>
                </div>
                <p className="text-muted-foreground mb-2">{profileData.email}</p>
                {profileData.location && (
                  <p className="text-muted-foreground mb-4 flex items-center gap-1">
                    📍 {profileData.location}
                  </p>
                )}
                {profileData.bio && (
                  <p className="text-foreground leading-relaxed">{profileData.bio}</p>
                )}
                {profileData.joinedDate && (
                  <Badge variant="secondary" className="mt-3">
                    Joined {profileData.joinedDate}
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {[
            { label: "Projects", value: "24", icon: "📁" },
            { label: "Followers", value: "1,234", icon: "👥" },
            { label: "Following", value: "89", icon: "➕" }
          ].map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="p-6 text-center">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <CardDescription>{stat.label}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                "Updated project 'React Dashboard'",
                "Followed Sarah Johnson",
                "Commented on 'UI Design Trends'",
                "Created new repository 'AI Tools'"
              ].map((activity, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">{activity}</span>
                  <Badge variant="outline" className="ml-auto">
                    {idx + 1}h ago
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};