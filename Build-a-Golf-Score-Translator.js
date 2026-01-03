/**In the game of Golf, each hole has a par, meaning the average number of strokes a golfer is expected to make in order to sink the ball in the hole to complete the play. Depending on how far above or below par your strokes are, there is a different nickname.

In this lab, you will write a function that converts the par and strokes to their nickname.

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.*/

/**
 * User Stories:

1. You should create a function named golfScore.

2. golfScore should take two numeric arguments, which are the par for the course and the amount of strokes made.

3. golfScore should return a string.

4. golfScore should return "Hole-in-one!" if strokes is 1.

5. golfScore should return "Eagle" if strokes is less than or equal to par minus 2.

6. golfScore should return "Birdie" if strokes is equal to par minus 1.

7. golfScore should return "Par" if strokes is equal to par.

8. golfScore should return "Bogey" if strokes is equal to par plus 1.

9. golfScore should return "Double Bogey" if strokes is equal to par plus 2.

10. golfScore should return "Go Home!" if strokes is greater than or equal to par plus 3.
 */


const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];


function golfScore(par, strokes) {
  if (strokes === 1) {
    return "Hole-in-one!";
  } else if (strokes <= par - 2) {
    return "Eagle";
  } else if (strokes === par - 1) {
    return "Birdie";
  } else if (strokes === par) {
    return "Par";
  } else if (strokes === par + 1) {
    return "Bogey";
  } else if (strokes === par + 2) {
    return "Double Bogey";
  } else { // strokes >= par + 3
    return "Go Home!";
  }
}

// Test examples
console.log(golfScore(5, 1)); // Hole-in-one!
console.log(golfScore(5, 3)); // Eagle
console.log(golfScore(4, 3)); // Birdie
console.log(golfScore(4, 4)); // Par
console.log(golfScore(4, 5)); // Bogey
console.log(golfScore(4, 6)); // Double Bogey
console.log(golfScore(4, 7)); // Go Home!
