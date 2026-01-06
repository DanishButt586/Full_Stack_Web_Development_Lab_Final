/**
 * WorkoutForm Component
 * A functional component for creating and editing workout entries
 * Contains input fields for exercise name, duration, calories, and date
 * Implements form validation and submission handling
 */

import { useState, useEffect } from 'react';
import './WorkoutForm.css';

const WorkoutForm = ({ onSubmit, editingWorkout, onCancelEdit }) => {
    // State for form input fields
    const [formData, setFormData] = useState({
        exerciseName: '',
        duration: '',
        calories: '',
        date: new Date().toISOString().split('T')[0] // Default to today's date
    });

    // State for form validation errors
    const [errors, setErrors] = useState({});
    
    // State for form submission status
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * Effect to populate form when editing an existing workout
     * Runs when editingWorkout prop changes
     */
    useEffect(() => {
        if (editingWorkout) {
            setFormData({
                exerciseName: editingWorkout.exerciseName,
                duration: editingWorkout.duration.toString(),
                calories: editingWorkout.calories.toString(),
                date: new Date(editingWorkout.date).toISOString().split('T')[0]
            });
            setErrors({});
        }
    }, [editingWorkout]);

    /**
     * Handle input field changes
     * Updates form state and clears related errors
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    /**
     * Validate form inputs before submission
     * Returns true if valid, false otherwise
     */
    const validateForm = () => {
        const newErrors = {};

        // Validate exercise name
        if (!formData.exerciseName.trim()) {
            newErrors.exerciseName = 'Exercise name is required';
        } else if (formData.exerciseName.trim().length < 2) {
            newErrors.exerciseName = 'Exercise name must be at least 2 characters';
        }

        // Validate duration
        if (!formData.duration) {
            newErrors.duration = 'Duration is required';
        } else if (parseInt(formData.duration) < 1) {
            newErrors.duration = 'Duration must be at least 1 minute';
        } else if (isNaN(parseInt(formData.duration))) {
            newErrors.duration = 'Duration must be a valid number';
        }

        // Validate calories
        if (!formData.calories) {
            newErrors.calories = 'Calories burned is required';
        } else if (parseInt(formData.calories) < 0) {
            newErrors.calories = 'Calories cannot be negative';
        } else if (isNaN(parseInt(formData.calories))) {
            newErrors.calories = 'Calories must be a valid number';
        }

        // Validate date
        if (!formData.date) {
            newErrors.date = 'Date is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    /**
     * Handle form submission
     * Validates form and calls parent onSubmit handler
     */
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate form before submission
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Prepare workout data with proper types
            const workoutData = {
                exerciseName: formData.exerciseName.trim(),
                duration: parseInt(formData.duration),
                calories: parseInt(formData.calories),
                date: formData.date
            };

            // Call parent submit handler
            await onSubmit(workoutData);

            // Reset form on successful submission (only for new workouts)
            if (!editingWorkout) {
                setFormData({
                    exerciseName: '',
                    duration: '',
                    calories: '',
                    date: new Date().toISOString().split('T')[0]
                });
            }
        } catch (error) {
            console.error('Form submission error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    /**
     * Handle cancel edit action
     * Resets form and notifies parent
     */
    const handleCancel = () => {
        setFormData({
            exerciseName: '',
            duration: '',
            calories: '',
            date: new Date().toISOString().split('T')[0]
        });
        setErrors({});
        onCancelEdit();
    };

    return (
        <div className="workout-form-container">
            <div className="form-header">
                <h2>{editingWorkout ? '✏️ Edit Workout' : '➕ Log New Workout'}</h2>
                <p>{editingWorkout ? 'Update your workout details' : 'Record your exercise session'}</p>
            </div>

            <form onSubmit={handleSubmit} className="workout-form">
                {/* Exercise Name Input */}
                <div className="form-group">
                    <label htmlFor="exerciseName">
                        <span className="label-icon">🏋️</span>
                        Exercise Name
                    </label>
                    <input
                        type="text"
                        id="exerciseName"
                        name="exerciseName"
                        value={formData.exerciseName}
                        onChange={handleChange}
                        placeholder="e.g., Running, Push-ups, Yoga"
                        className={errors.exerciseName ? 'error' : ''}
                        disabled={isSubmitting}
                    />
                    {errors.exerciseName && (
                        <span className="error-text">{errors.exerciseName}</span>
                    )}
                </div>

                {/* Duration Input */}
                <div className="form-group">
                    <label htmlFor="duration">
                        <span className="label-icon">⏱️</span>
                        Duration (minutes)
                    </label>
                    <input
                        type="number"
                        id="duration"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="e.g., 30"
                        min="1"
                        className={errors.duration ? 'error' : ''}
                        disabled={isSubmitting}
                    />
                    {errors.duration && (
                        <span className="error-text">{errors.duration}</span>
                    )}
                </div>

                {/* Calories Input */}
                <div className="form-group">
                    <label htmlFor="calories">
                        <span className="label-icon">🔥</span>
                        Calories Burned
                    </label>
                    <input
                        type="number"
                        id="calories"
                        name="calories"
                        value={formData.calories}
                        onChange={handleChange}
                        placeholder="e.g., 250"
                        min="0"
                        className={errors.calories ? 'error' : ''}
                        disabled={isSubmitting}
                    />
                    {errors.calories && (
                        <span className="error-text">{errors.calories}</span>
                    )}
                </div>

                {/* Date Input */}
                <div className="form-group">
                    <label htmlFor="date">
                        <span className="label-icon">📅</span>
                        Date
                    </label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className={errors.date ? 'error' : ''}
                        disabled={isSubmitting}
                    />
                    {errors.date && (
                        <span className="error-text">{errors.date}</span>
                    )}
                </div>

                {/* Form Action Buttons */}
                <div className="form-actions">
                    <button 
                        type="submit" 
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <span className="btn-spinner"></span>
                                {editingWorkout ? 'Updating...' : 'Logging...'}
                            </>
                        ) : (
                            editingWorkout ? '✓ Update Workout' : '+ Log Workout'
                        )}
                    </button>
                    
                    {editingWorkout && (
                        <button 
                            type="button" 
                            className="btn btn-secondary"
                            onClick={handleCancel}
                            disabled={isSubmitting}
                        >
                            ✕ Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default WorkoutForm;
