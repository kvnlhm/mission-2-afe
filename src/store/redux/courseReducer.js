import { createSlice } from '@reduxjs/toolkit';
import { courseService } from '../../services/api/userService';

const initialState = {
  courses: [],
  loading: false,
  error: null,
};

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setCourses: (state, action) => {
      state.courses = action.payload;
    },
    addCourse: (state, action) => {
      state.courses.push(action.payload);
    },
    updateCourse: (state, action) => {
      const index = state.courses.findIndex(course => course.id === action.payload.id);
      if (index !== -1) {
        state.courses[index] = action.payload;
      }
    },
    deleteCourse: (state, action) => {
      state.courses = state.courses.filter(course => course.id !== action.payload);
    },
  },
});

export const { setLoading, setError, setCourses, addCourse, updateCourse, deleteCourse } = courseSlice.actions;

// Thunk functions for async operations
export const fetchCourses = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const courses = await courseService.getAll();
    dispatch(setCourses(courses));
  } catch (error) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const createCourse = (courseData) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const newCourse = await courseService.create(courseData);
    dispatch(addCourse(newCourse));
    return newCourse;
  } catch (error) {
    dispatch(setError(error.message));
    throw error;
  } finally {
    dispatch(setLoading(false));
  }
};

export const editCourse = (id, courseData) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const updatedCourse = await courseService.update(id, courseData);
    dispatch(updateCourse(updatedCourse));
    return updatedCourse;
  } catch (error) {
    dispatch(setError(error.message));
    throw error;
  } finally {
    dispatch(setLoading(false));
  }
};

export const removeCourse = (id) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    await courseService.delete(id);
    dispatch(deleteCourse(id));
  } catch (error) {
    dispatch(setError(error.message));
    throw error;
  } finally {
    dispatch(setLoading(false));
  }
};

export default courseSlice.reducer;
