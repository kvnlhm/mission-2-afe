import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCourses } from '../store/redux/courseReducer';

const TestRedux = () => {
  const dispatch = useDispatch();
  const { courses, loading, error } = useSelector(state => state.courses);

  const handleFetchCourses = () => {
    dispatch(fetchCourses());
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Redux Integration Test</h2>
      
      <button
        onClick={handleFetchCourses}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Fetch Courses
      </button>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      
      <div>
        <h3 className="text-xl font-semibold mb-2">Courses ({courses.length}):</h3>
        <ul className="list-disc pl-5">
          {courses.map(course => (
            <li key={course.id} className="mb-2">
              <strong>{course.title}</strong> by {course.instructor} - Rating: {course.rating}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TestRedux;
