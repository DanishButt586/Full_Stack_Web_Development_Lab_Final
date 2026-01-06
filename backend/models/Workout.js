/**
 * Workout Model
 * Defines the MongoDB schema for workout records
 * Contains fields for exercise details including name, duration, calories, and date
 */

const mongoose = require('mongoose');

// Define the workout schema with validation rules
const workoutSchema = new mongoose.Schema({
    // Name of the exercise (required field)
    exerciseName: {
        type: String,
        required: [true, 'Exercise name is required'],
        trim: true,
        minlength: [2, 'Exercise name must be at least 2 characters']
    },
    // Duration of workout in minutes (required, must be positive)
    duration: {
        type: Number,
        required: [true, 'Duration is required'],
        min: [1, 'Duration must be at least 1 minute']
    },
    // Calories burned during the workout (required, must be non-negative)
    calories: {
        type: Number,
        required: [true, 'Calories burned is required'],
        min: [0, 'Calories cannot be negative']
    },
    // Date of the workout session
    date: {
        type: Date,
        required: [true, 'Date is required'],
        default: Date.now
    }
}, {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true
});

// Create and export the Workout model based on the schema
const Workout = mongoose.model('Workout', workoutSchema);

module.exports = Workout;
