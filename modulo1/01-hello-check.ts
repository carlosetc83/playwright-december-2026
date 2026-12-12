console.log("Hello QA World");

//First type of variable
const environment: string = "QA";

console.log("Hello Automation " + environment);

//string interpolation
console.log(`Hello Automation ${environment}`);

//Second type of variable
let testRun: number = 0;
console.log(`Test ejecutcados: ${testRun}`);
testRun = testRun + 3;
console.log(`Test ejecutcados: ${testRun}`);


console.log(`Node: ${process.version}`);
