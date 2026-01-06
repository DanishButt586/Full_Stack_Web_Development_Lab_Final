/**
 * WorkoutList Component
 * A functional component to display workout history in a card format
 * Shows all logged workouts with options to update or delete each entry
 * Implements responsive grid layout for different screen sizes
 */

import './WorkoutList.css';

const WorkoutList = ({ workouts, onEdit, onDelete, isLoading }) => {
    /**
     * Format date for display
     * Converts ISO date string to readable format
     */
    const formatDate = (dateString) => {
        const options = { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    /**
     * Calculate relative time (e.g., "2 days ago")
     */
    const getRelativeTime = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = now - date;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return `${Math.floor(diffDays / 30)} months ago`;
    };

    /**
     * Get exercise icon based on exercise name
     */
    const getExerciseIcon = (exerciseName) => {
        const name = exerciseName.toLowerCase();
        if (name.includes('run') || name.includes('jog')) return '🏃';
        if (name.includes('swim')) return '🏊';
        if (name.includes('bike') || name.includes('cycl')) return '🚴';
        if (name.includes('yoga')) return '🧘';
        if (name.includes('weight') || name.includes('lift')) return '🏋️';
        if (name.includes('push') || name.includes('pull')) return '💪';
        if (name.includes('walk')) return '🚶';
        if (name.includes('stretch')) return '🤸';
        if (name.includes('dance')) return '💃';
        if (name.includes('box')) return '🥊';
        return '🏃';
    };

    // Show loading state
    if (isLoading) {
        return (
            <div className="workout-list-container">
                <div className="list-header">
                    <h2>📋 Workout History</h2>
                </div>
                <div className="loading-state">
                    <div className="loading-spinner"></div>
                    <p>Loading your workouts...</p>
                </div>
            </div>
        );
    }

    // Show empty state when no workouts
    if (!workouts || workouts.length === 0) {
        return (
            <div className="workout-list-container">
                <div className="list-header">
                    <h2>📋 Workout History</h2>
                </div>
                <div className="empty-state">
                    <div className="empty-icon">🏃‍♂️</div>
                    <h3>No Workouts Yet</h3>
                    <p>Start logging your fitness journey by adding your first workout!</p>
                </div>
            </div>
        );
    }

    // Calculate stats
    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);

    return (
        <div className="workout-list-container">
            {/* List Header */}
            <div className="list-header">
                <h2>📋 Workout History</h2>
                <span className="workout-count">{totalWorkouts} workout{totalWorkouts !== 1 ? 's' : ''}</span>
            </div>

            {/* Summary Stats */}
            <div className="stats-container">
                <div className="stat-card">
                    <span className="stat-icon">🎯</span>
                    <div className="stat-info">
                        <span className="stat-value">{totalWorkouts}</span>
                        <span className="stat-label">Workouts</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="stat-icon">⏱️</span>
                    <div className="stat-info">
                        <span className="stat-value">{totalDuration}</span>
                        <span className="stat-label">Minutes</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="stat-icon">🔥</span>
                    <div className="stat-info">
                        <span className="stat-value">{totalCalories.toLocaleString()}</span>
                        <span className="stat-label">Calories</span>
                    </div>
                </div>
            </div>

            {/* Workout Cards */}
            <div className="workout-cards">
                {workouts.map((workout) => (
                    <div key={workout._id} className="workout-card">
                        {/* Card Header */}
                        <div className="card-header">
                            <div className="exercise-info">
                                <span className="exercise-icon">
                                    {getExerciseIcon(workout.exerciseName)}
                                </span>
                                <h3 className="exercise-name">{workout.exerciseName}</h3>
                            </div>
                            <span className="relative-time">{getRelativeTime(workout.date)}</span>
                        </div>

                        {/* Card Body - Workout Details */}
                        <div className="card-body">
                            <div className="detail-item">
                                <span className="detail-icon">⏱️</span>
                                <div className="detail-content">
                                    <span className="detail-value">{workout.duration}</span>
                                    <span className="detail-label">minutes</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <span className="detail-icon">🔥</span>
                                <div className="detail-content">
                                    <span className="detail-value">{workout.calories}</span>
                                    <span className="detail-label">calories</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <span className="detail-icon">📅</span>
                                <div className="detail-content">
                                    <span className="detail-value date-value">{formatDate(workout.date)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Card Actions */}
                        <div className="card-actions">
                            <button 
                                className="btn-action btn-edit"
                                onClick={() => onEdit(workout)}
                                title="Edit workout"
                            >
                                ✏️ Update
                            </button>
                            <button 
                                className="btn-action btn-delete"
                                onClick={() => onDelete(workout._id)}
                                title="Delete workout"
                            >
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WorkoutList;
