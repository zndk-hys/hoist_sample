say_var();   // TypeError: say_var is not a function
say_let();   // ReferenceError: Cannot access 'say_let' before initialization
say_const(); // ReferenceError: Cannot access 'say_const' before initialization

var say_var = function() {
  console.log('hello');
}

let say_let = function() {
  console.log('hello');
}

const say_const = function() {
  console.log('hello');
}