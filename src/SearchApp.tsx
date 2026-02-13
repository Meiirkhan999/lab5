import React, { useState } from 'react';
import type { User } from './types';
import { UserCard } from './UserCard';

const INITIAL_DATA: User[] = [
  {
    name: 'Alice',
    email: 'alice@mail.com',
    age: 25,
    location: 'Almaty',
    bio: 'Frontend dev, likes React + TS.',
  },
  {
    name: 'Bob',
    email: 'bob@mail.com',
    age: 30,
    location: 'Astana',
    bio: 'Backend-oriented, enjoys APIs.',
  },
  {
    name: 'Charlie',
    email: 'charlie@mail.com',
    age: 22,
    location: 'Shymkent',
    bio: 'Student, learning web development.',
  },
  {
    name: 'Diana',
    email: 'diana@mail.com',
    age: 27,
    location: 'Karaganda',
    bio: 'UI/UX-focused, loves clean design.',
  },
  {
    name: 'Ethan',
    email: 'ethan@mail.com',
    age: 35,
    location: 'Aktobe',
    bio: 'Full-stack engineer, likes DevOps.',
  },
  {
    name: 'Fatima',
    email: 'fatima@mail.com',
    age: 24,
    location: 'Atyrau',
    bio: 'QA + automation, learning TypeScript.',
  },
  {
    name: 'Gleb',
    email: 'gleb@mail.com',
    age: 29,
    location: 'Kostanay',
    bio: 'Data-driven, enjoys dashboards.',
  },
  {
    name: 'Hana',
    email: 'hana@mail.com',
    age: 31,
    location: 'Pavlodar',
    bio: 'Product-minded engineer.',
  },
  {
    name: 'Ilyas',
    email: 'ilyas@mail.com',
    age: 19,
    location: 'Taraz',
    bio: 'Beginner, practicing React hooks.',
  },
  {
    name: 'Zarina',
    email: 'zarina@mail.com',
    age: 26,
    location: 'Semey',
    bio: 'Enjoys building reusable components.',
  },
];

const containerStyle: React.CSSProperties = {
  maxWidth: '720px',
  margin: '0 auto',
  padding: '40px 16px',
  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  minHeight: '100vh',
  backgroundColor: '#020617',
  color: '#e5e7eb',
};

const headerStyle: React.CSSProperties = {
  marginBottom: '24px',
};

const searchBarStyle: React.CSSProperties = {
  display: 'flex',
  gap: '8px',
  marginBottom: '12px',
};

const inputStyle: React.CSSProperties = {
  flex: 1,
  padding: '10px 12px',
  borderRadius: '999px',
  border: '1px solid #374151',
  backgroundColor: '#020617',
  color: '#e5e7eb',
  outline: 'none',
};

const buttonStyle: React.CSSProperties = {
  padding: '10px 16px',
  borderRadius: '999px',
  border: 'none',
  backgroundColor: '#111827',
  color: '#f9fafb',
  cursor: 'pointer',
  fontWeight: 500,
};

const helperTextStyle: React.CSSProperties = {
  marginBottom: '16px',
  fontSize: '0.85rem',
  color: '#9ca3af',
};

const resultInfoStyle: React.CSSProperties = {
  marginBottom: '12px',
  fontSize: '0.9rem',
  color: '#9ca3af',
};

const filterBarStyle: React.CSSProperties = {
  display: 'flex',
  gap: '8px',
  marginBottom: '16px',
  alignItems: 'center',
};

const minAgeInputStyle: React.CSSProperties = {
  width: '120px',
  padding: '8px 10px',
  borderRadius: '999px',
  border: '1px solid #374151',
  backgroundColor: '#020617',
  color: '#e5e7eb',
  outline: 'none',
  fontSize: '0.85rem',
};

const selectStyle: React.CSSProperties = {
  padding: '8px 10px',
  borderRadius: '999px',
  border: '1px solid #374151',
  backgroundColor: '#020617',
  color: '#e5e7eb',
  fontSize: '0.85rem',
};

export const SearchApp = () => {
  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [minAge, setMinAge] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'age'>('name');

  const applyFilters = (term: string, minAgeValue: string, sortValue: 'name' | 'age') => {
    const lowered = term.toLowerCase().trim();
    const parsedMinAge = Number(minAgeValue);
    const hasMinAge = minAgeValue.trim() !== '' && !Number.isNaN(parsedMinAge);

    const filtered = users.filter((u) => {
      const matchesName =
        lowered === '' || u.name.toLowerCase().includes(lowered);
      const matchesAge = !hasMinAge || u.age >= parsedMinAge;
      return matchesName && matchesAge;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortValue === 'name') {
        return a.name.localeCompare(b.name);
      }
      return a.age - b.age;
    });

    setFilteredUsers(sorted);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);
    applyFilters(term, minAge, sortBy);
  };

  const handleClear = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setSearchTerm('');
    setMinAge('');
    setSortBy('name');
    setFilteredUsers(users);
  };

  const handleMinAgeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setMinAge(value);
    applyFilters(searchTerm, value, sortBy);
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value === 'age' ? 'age' : 'name';
    setSortBy(value);
    applyFilters(searchTerm, minAge, value);
  };

  const hasResults = filteredUsers.length > 0;

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1 style={{ marginBottom: 4 }}>User Search</h1>
        <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.9rem' }}>
          Filter users by name in real time. Search is case-insensitive.
        </p>
      </header>

      <div style={searchBarStyle}>
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={handleSearch}
          style={inputStyle}
        />
        <button type="button" onClick={handleClear} style={buttonStyle}>
          Clear
        </button>
      </div>

      <p style={helperTextStyle}>
        Tip: try typing part of a name, for example &quot;ali&quot; to match &quot;Alice&quot;.
      </p>

      <div style={filterBarStyle}>
        <label style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
          Min age:
          <input
            type="number"
            min={0}
            value={minAge}
            onChange={handleMinAgeChange}
            style={{ ...minAgeInputStyle, marginLeft: 6 }}
          />
        </label>

        <label style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
          Sort by:
          <select
            value={sortBy}
            onChange={handleSortChange}
            style={{ ...selectStyle, marginLeft: 6 }}
          >
            <option value="name">Name (A–Z)</option>
            <option value="age">Age (ascending)</option>
          </select>
        </label>
      </div>

      <div style={resultInfoStyle}>
        {searchTerm
          ? `Search: "${searchTerm}", results: ${filteredUsers.length}`
          : `Showing all users (${filteredUsers.length})`}
      </div>

      {!hasResults ? (
        <p>No results found for &quot;{searchTerm}&quot;.</p>
      ) : (
        <div>
          {filteredUsers.map((user) => (
            <UserCard key={user.email} user={user}>
              <p>Matched by search term: "{searchTerm || 'none'}"</p>
            </UserCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchApp;

