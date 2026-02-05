//Part 1 with bonus

function greet(name = "Stranger") {
    return "Hello, " + name;
}
console.log(greet("Solomon"));
console.log(greet());

//Part 2
function addNumbers(num1, num2) {
  return num1 + num2;
}
console.log(addNumbers(66, 1));

//Part 3
let x = 10; 
function changeValue() {
  let x = 67; 
  console.log(x);
}
console.log(x);
changeValue();
console.log(x);

//Part 4 with bonus
function outerFunction() {
    let count = 0;
    return function () {
        count++;// adds 1 to local variable "count" each time its called
        console.log(count);
        return count;
    };
}
const counter = outerFunction();
counter();
counter();
counter();
counter();
counter();
counter();

function loopCounter(limit) {
    let i = 0;

    return function () {
        if (i < limit) {
            i++;
            return i;
        }
        if (i === limit) {
            i++; // move past limit
            return "Loop finished!";
        }
        if (i === limit + 1) {
            i++; 
            return "I told you the loop was finished";
        }
        return "PLEASE STOP";
    };
}

const myLoop = loopCounter(3); // if i dont set a limint then it would just keep incrementing like the abnove function
console.log(myLoop());
console.log(myLoop());
console.log(myLoop());
console.log(myLoop());
console.log(myLoop());
console.log(myLoop());