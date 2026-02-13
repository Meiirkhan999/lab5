import React from 'react';
import type { User } from './types';

interface UserCardProps {
  user: User;
  children: React.ReactNode;
}

const cardStyle: React.CSSProperties = {
  border: '1px solid #374151',
  borderRadius: '12px',
  padding: '16px 20px',
  marginBottom: '16px',
  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.35)',
  backgroundColor: '#111827',
  color: '#e5e7eb',
};

export const UserCard = ({ user, children }: UserCardProps) => {
  return (
    <div style={cardStyle}>
      <h2 style={{ marginTop: 0, marginBottom: 4 }}>{user.name}</h2>
      <p style={{ margin: '4px 0 8px', color: '#9ca3af', fontSize: '0.9rem' }}>
        {user.email} | Age: {user.age}
      </p>
      {user.location && (
        <p style={{ margin: '0 0 8px', color: '#cbd5e1', fontSize: '0.9rem' }}>
          Location: {user.location}
        </p>
      )}
      {user.bio && (
        <p style={{ margin: '0 0 8px', color: '#cbd5e1', fontSize: '0.9rem' }}>
          {user.bio}
        </p>
      )}
      <div style={{ marginTop: 4 }}>{children}</div>
    </div>
  );
};

