import React, { useState, useEffect, useDebounce } from 'react';

// Simple debounce hook implementation
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

const allCourses = [
  { id: 1, name: 'React for Beginners' },
  { id: 2, name: 'Advanced JS' },
  { id: 3, name: 'Data Science Bootcamp' },
  { id: 4, name: 'Video editing' },
];

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearch) {
      const filtered = allCourses.filter(course =>
        course.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults(allCourses);
    }
  }, [debouncedSearch]);

  return (
    <div className="container">
      <h2>Welcome to LearningYourWay(LYW)!</h2>
      <input
        type="text"
        placeholder="Search courses to get started..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />
      <div className="course-list">
        {results.map(c => <div key={c.id} className="course-item">{c.name}</div>)}
      </div>
    </div>
  );
}
export default Home;
