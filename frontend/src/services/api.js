/**
 * API Service
 * Handles all HTTP requests to the backend API
 * Provides functions for CRUD operations on workouts
 */

import axios from 'axios';

// Base URL for the backend API
const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default configuration
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000 // 10 second timeout
});

/**
 * Workout API Service
 * Contains all workout-related API calls
 */
const workoutService = {
    /**
     * Fetch all workouts from the backend
     * @returns {Promise} - Promise resolving to array of workouts
     */
    getAllWorkouts: async () => {
        try {
            const response = await api.get('/workouts');
            return response.data;
        } catch (error) {
            console.error('Error fetching workouts:', error);
            throw handleApiError(error);
        }
    },

    /**
     * Fetch a single workout by ID
     * @param {string} id - Workout ID
     * @returns {Promise} - Promise resolving to workout object
     */
    getWorkoutById: async (id) => {
        try {
            const response = await api.get(`/workouts/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching workout:', error);
            throw handleApiError(error);
        }
    },

    /**
     * Create a new workout
     * @param {Object} workoutData - Workout details
     * @returns {Promise} - Promise resolving to created workout
     */
    createWorkout: async (workoutData) => {
        try {
            const response = await api.post('/workouts', workoutData);
            return response.data;
        } catch (error) {
            console.error('Error creating workout:', error);
            throw handleApiError(error);
        }
    },

    /**
     * Update an existing workout
     * @param {string} id - Workout ID
     * @param {Object} workoutData - Updated workout details
     * @returns {Promise} - Promise resolving to updated workout
     */
    updateWorkout: async (id, workoutData) => {
        try {
            const response = await api.put(`/workouts/${id}`, workoutData);
            return response.data;
        } catch (error) {
            console.error('Error updating workout:', error);
            throw handleApiError(error);
        }
    },

    /**
     * Delete a workout
     * @param {string} id - Workout ID
     * @returns {Promise} - Promise resolving to deletion confirmation
     */
    deleteWorkout: async (id) => {
        try {
            const response = await api.delete(`/workouts/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error deleting workout:', error);
            throw handleApiError(error);
        }
    }
};

/**
 * Handle API errors and return user-friendly messages
 * @param {Error} error - The error object from axios
 * @returns {Error} - Error with user-friendly message
 */
const handleApiError = (error) => {
    let message = 'An unexpected error occurred';

    if (error.response) {
        // Server responded with error status
        const status = error.response.status;
        const serverMessage = error.response.data?.message;

        switch (status) {
            case 400:
                message = serverMessage || 'Invalid request. Please check your input.';
                break;
            case 404:
                message = serverMessage || 'Workout not found.';
                break;
            case 500:
                message = 'Server error. Please try again later.';
                break;
            default:
                message = serverMessage || `Error: ${status}`;
        }
    } else if (error.request) {
        // Request made but no response received
        message = 'Unable to connect to server. Please check your connection.';
    } else {
        // Error setting up the request
        message = error.message || 'Failed to make request.';
    }

    const apiError = new Error(message);
    apiError.originalError = error;
    return apiError;
};

export default workoutService;
