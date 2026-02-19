function doNothing() {}

function sayHello() {
  console.log("Hello!");
}
sayHello();

function sayHelloGuadalupe() {
    console.log("Hello, Guadalupe!");
}


function sayHelloToLiz() {
    console.log("Hello, Liz!");
}


function sayHelloToSamip() {
    console.log("Hello, Samip!");
}
sayHelloToSamip();
sayHelloToLiz();
sayHelloGuadalupe();

function sayHelloTo(firstName) {
    console.log(`Hello, ${firstName}!`);
}

sayHelloTo("Guadalupe");
sayHelloTo("Liz");
sayHelloTo("Samip");

function say(greeting, firstName) {
  return `${greeting}, ${firstName}!`;
}
say("Goodbye", "Julio");
say("Julio","Hello" );

function say(greeting, firstName) {
  console.log("firstName: ", firstName);
  console.log("greeting: ", greeting);
  console.log(`${greeting}, ${firstName}!`);
}

function add(x, y) {
  return x + y;
}
console.log(add(1, 2));

function say(greeting, firstName) {
    console.log("I was Called!");
    return `${greeting}, ${firstName}!`;
}

function iLikeApples() {
    console.log("I like apples!");
}

function iLikeBannanas() {
    console.log("I like bannanas!");
}

function iLikeFruit() {
    iLikeApples();
    iLikeBannanas();
}

iLikeFruit();