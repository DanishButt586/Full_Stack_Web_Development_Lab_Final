/**
 * Main App Component
 * Root component of the Fitness Tracker application
 * Manages global state and orchestrates child components
 * Implements useEffect for data fetching and useState for state management
 */

import { useState, useEffect } from 'react';
import WorkoutForm from './components/WorkoutForm';
import WorkoutList from './components/WorkoutList';
import workoutService from './services/api';
import './App.css';

function App() {
    // State to store all workout records
    const [workouts, setWorkouts] = useState([]);
    
    // State to track loading status
    const [isLoading, setIsLoading] = useState(true);
    
    // State to store error messages
    const [error, setError] = useState(null);
    
    // State to store success messages
    const [success, setSuccess] = useState(null);
    
    // State to track which workout is being edited
    const [editingWorkout, setEditingWorkout] = useState(null);

    /**
     * useEffect hook to fetch workouts when component mounts
     * Retrieves all workout data from the backend API
     */
    useEffect(() => {
        fetchWorkouts();
    }, []);

    /**
     * Auto-clear messages for 5 sec
     */
    useEffect(() => {
        if (error || success) {
            const timer = setTimeout(() => {
                setError(null);
                setSuccess(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [error, success]);

    /**
     * Fetch all workouts from the backend
     */
    const fetchWorkouts = async () => {
        try {
            setIsLoading(true);
            setError(null);
            
            const response = await workoutService.getAllWorkouts();
            
            if (response.success) {
                setWorkouts(response.data);
            }
        } catch (err) {
            setError(err.message || 'Failed to fetch workouts');
            console.error('Fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Handle form submission for creating or updating a workout
     * @param {Object} workoutData - The workout data from the form
     */
    const handleFormSubmit = async (workoutData) => {
        try {
            setError(null);
            
            if (editingWorkout) {
                // Update existing workout
                const response = await workoutService.updateWorkout(
                    editingWorkout._id, 
                    workoutData
                );
                
                if (response.success) {
                    // Update the workout in state in real-time
                    setWorkouts(prevWorkouts => 
                        prevWorkouts.map(w => 
                            w._id === editingWorkout._id ? response.data : w
                        )
                    );
                    setSuccess('Workout updated successfully!');
                    setEditingWorkout(null);
                }
            } else {
                // Create new workout
                const response = await workoutService.createWorkout(workoutData);
                
                if (response.success) {
                    // Add new workout to state in real-time (at the beginning)
                    setWorkouts(prevWorkouts => [response.data, ...prevWorkouts]);
                    setSuccess('Workout logged successfully!');
                }
            }
        } catch (err) {
            setError(err.message || 'Failed to save workout');
            throw err; // Re-throw to let form handle it
        }
    };

    /**
     * Handle edit button click
     * Sets the workout to be edited and scrolls to form
     * @param {Object} workout - The workout to edit
     */
    const handleEdit = (workout) => {
        setEditingWorkout(workout);
        setError(null);
        setSuccess(null);
        
        // Scroll to form on mobile devices
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    /**
     * Handle cancel edit action
     */
    const handleCancelEdit = () => {
        setEditingWorkout(null);
    };

    /**
     * Handle delete button click
     * Removes a workout from the database and updates state
     * @param {string} workoutId - The ID of the workout to delete
     */
    const handleDelete = async (workoutId) => {
        // Confirm deletion with user
        if (!window.confirm('Are you sure you want to delete this workout?')) {
            return;
        }

        try {
            setError(null);
            
            const response = await workoutService.deleteWorkout(workoutId);
            
            if (response.success) {
                // Remove workout from state in real-time
                setWorkouts(prevWorkouts => 
                    prevWorkouts.filter(w => w._id !== workoutId)
                );
                setSuccess('Workout deleted successfully!');
                
                // Clear editing state if deleting the workout being edited
                if (editingWorkout && editingWorkout._id === workoutId) {
                    setEditingWorkout(null);
                }
            }
        } catch (err) {
            setError(err.message || 'Failed to delete workout');
        }
    };

    /**
     * Dismiss error message
     */
    const dismissError = () => setError(null);

    /**
     * Dismiss success message
     */
    const dismissSuccess = () => setSuccess(null);

    return (
        <div className="app-container">
            {/* App Header */}
            <header className="app-header">
                <h1>
                    <span className="header-icon">💪</span>
                    Fitness Tracker
                </h1>
                <p>Track your workouts, monitor your progress, achieve your goals</p>
            </header>

            {/* Error Message Display */}
            {error && (
                <div className="error-message">
                    <span>⚠️</span>
                    <span>{error}</span>
                    <button className="dismiss-btn" onClick={dismissError}>×</button>
                </div>
            )}

            {/* Success Message Display */}
            {success && (
                <div className="success-message">
                    <span>✅</span>
                    <span>{success}</span>
                    <button className="dismiss-btn" onClick={dismissSuccess}>×</button>
                </div>
            )}

            {/* Main Content Area */}
            <main className="main-content">
                {/* Workout Entry Form */}
                <WorkoutForm 
                    onSubmit={handleFormSubmit}
                    editingWorkout={editingWorkout}
                    onCancelEdit={handleCancelEdit}
                />

                {/* Workout History List */}
                <WorkoutList 
                    workouts={workouts}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    isLoading={isLoading}
                />
            </main>

            {/* Footer */}
            <footer className="app-footer">
                <p>© 2026 Fitness Tracker | Built with React & Node.js</p>
            </footer>
        </div>
    );
}

export default App;
