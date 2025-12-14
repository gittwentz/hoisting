/* Task 1: Declare a Destination Variable */
// Use `let` to declare a variable named `destination`
let destination = "Ancient Egypt";
console.log(destination);

/* Task 2: Change the Destination */
// Change the destination to a new place
destination = "Medieval Europe";
console.log(destination);

/* Task 3: Declare a Constant Travel Date */
// Use `const` to declare a variable named `travelDate`
const travelDate = "2024-03-15";

// Trying to change a const will cause an error
// travelDate = "2025-01-01";

/*
 * Observations:
 * A `const` variable cannot be changed after it is created.
 * If you try to change it, JavaScript gives an error.
 * This helps protect values that should not change.
 */

/* Task 4: Experiment with Variable Hoisting */
// Try to use the variable before it is declared
console.log(timeMachineModel);

var timeMachineModel = "T-800";

/*
 * Observations:
 * Variables declared with `var` are hoisted to the top of the file.
 * This means JavaScript knows the variable exists before this line runs.
 * However, the value is not set yet, so it prints `undefined` instead of crashing.
 */
