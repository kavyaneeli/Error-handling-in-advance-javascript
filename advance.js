//track the stack

function greet() {
  console.log('Hi');
  sayBye();
}

function sayBye() {
  console.log('Bye');
}

greet();
console.log('Done');


//task-2
// setTimeout(() => console.log('One'), 3000);
// setTimeout(() => console.log('Two'), 1000);
// setTimeout(() => console.log('Three'), 2000);

// //task-3
// for (var i = 1; i <= 3; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, i * 1000);
// }

//task-4
// function makeCounter() {
//   let count = 0;
//   return function() {
//     count++;
//     console.log(count);
//   };
// }

// const counter1 = makeCounter();
// counter1();
// counter1();

// const counter2 = makeCounter();
// counter2();

//task-5
function logLater(id) {
  setTimeout(() => {
    console.log('ID is', id);
  }, 1000);
}

logLater(1);
logLater(2);
logLater(3);























