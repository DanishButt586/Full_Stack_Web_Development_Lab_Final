/**
 * Workout Routes
 * Defines all RESTful API endpoints for workout operations
 * Includes CRUD operations: Create, Read, Update, Delete
 * Using in-memory storage for local development
 */

const express = require('express');
const router = express.Router();

// In-memory data store for workouts
let workouts = [
    {
        _id: '1',
        exerciseName: 'Running',
        duration: 30,
        calories: 300,
        date: '2026-01-06',
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: '2', 
        exerciseName: 'Push-ups',
        duration: 15,
        calories: 150,
        date: '2026-01-05',
        createdAt: new Date(),
        updatedAt: new Date()
    }
];

// Counter for generating unique IDs
let nextId = 3;

/**
 * @route   GET /api/workouts
 * @desc    Retrieve all workout records
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        // Sort workouts by date (newest first)
        const sortedWorkouts = workouts.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        // Return success response with workouts array
        res.status(200).json({
            success: true,
            count: workouts.length,
            data: sortedWorkouts
        });
    } catch (error) {
        // Log error for debugging and return error response 
        console.error('Error fetching workouts:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve workouts',
            error: error.message
        });
    }
});

/**
 * @route   GET /api/workouts/:id
 * @desc    Retrieve a single workout by ID
 * @access  Public
 */
router.get('/:id', async (req, res) => {
    try {
        const workout = workouts.find(w => w._id === req.params.id);
        
        // Check if workout exists
        if (!workout) {
            return res.status(404).json({
                success: false,
                message: 'Workout not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: workout
        });
    } catch (error) {
        console.error('Error fetching workout:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve workout',
            error: error.message
        });
    }
});

/**
 * @route   POST /api/workouts
 * @desc    Log a new workout session
 * @access  Public
 */
router.post('/', async (req, res) => {
    try {
        // Extract workout details from request body
        const { exerciseName, duration, calories, date } = req.body;
        
        // Validate required fields
        if (!exerciseName || !duration || !calories || !date) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields: exerciseName, duration, calories, date'
            });
        }
        
        // Validate data types and values
        if (isNaN(duration) || duration < 1) {
            return res.status(400).json({
                success: false,
                message: 'Duration must be a positive number'
            });
        }
        
        if (isNaN(calories) || calories < 0) {
            return res.status(400).json({
                success: false,
                message: 'Calories must be a non-negative number'
            });
        }
        
        // Create new workout object
        const newWorkout = {
            _id: nextId.toString(),
            exerciseName: exerciseName.trim(),
            duration: parseInt(duration),
            calories: parseInt(calories),
            date,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        
        // Add to workouts array
        workouts.push(newWorkout);
        nextId++;
        
        // Return success response with created workout
        res.status(201).json({
            success: true,
            message: 'Workout logged successfully',
            data: newWorkout
        });
    } catch (error) {
        console.error('Error creating workout:', error.message);
        
        res.status(500).json({
            success: false,
            message: 'Failed to log workout',
            error: error.message
        });
    }
});

/**
 * @route   PUT /api/workouts/:id
 * @desc    Update workout details by ID
 * @access  Public
 */
router.put('/:id', async (req, res) => {
    try {
        const { exerciseName, duration, calories, date } = req.body;
        
        // Find workout index
        const workoutIndex = workouts.findIndex(w => w._id === req.params.id);
        
        // Check if workout exists
        if (workoutIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Workout not found'
            });
        }
        
        // Validate data if provided
        if (duration !== undefined && (isNaN(duration) || duration < 1)) {
            return res.status(400).json({
                success: false,
                message: 'Duration must be a positive number'
            });
        }
        
        if (calories !== undefined && (isNaN(calories) || calories < 0)) {
            return res.status(400).json({
                success: false,
                message: 'Calories must be a non-negative number'
            });
        }
        
        // Update workout
        const updatedWorkout = {
            ...workouts[workoutIndex],
            exerciseName: exerciseName ? exerciseName.trim() : workouts[workoutIndex].exerciseName,
            duration: duration !== undefined ? parseInt(duration) : workouts[workoutIndex].duration,
            calories: calories !== undefined ? parseInt(calories) : workouts[workoutIndex].calories,
            date: date || workouts[workoutIndex].date,
            updatedAt: new Date()
        };
        
        workouts[workoutIndex] = updatedWorkout;
        
        res.status(200).json({
            success: true,
            message: 'Workout updated successfully',
            data: updatedWorkout
        });
    } catch (error) {
        console.error('Error updating workout:', error.message);
        
        res.status(500).json({
            success: false,
            message: 'Failed to update workout',
            error: error.message
        });
    }
});

/**
 * @route   DELETE /api/workouts/:id
 * @desc    Remove a workout record by ID
 * @access  Public
 */
router.delete('/:id', async (req, res) => {
    try {
        // Find workout index
        const workoutIndex = workouts.findIndex(w => w._id === req.params.id);
        
        // Check if workout exists
        if (workoutIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Workout not found'
            });
        }
        
        // Remove workout from array
        const deletedWorkout = workouts.splice(workoutIndex, 1)[0];
        
        res.status(200).json({
            success: true,
            message: 'Workout deleted successfully',
            data: deletedWorkout
        });
    } catch (error) {
        console.error('Error deleting workout:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to delete workout',
            error: error.message
        });
    }
});

module.exports = router;
