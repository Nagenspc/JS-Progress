//Objects In Javascript
const mySym = Symbol("key1");
const JsUser = {
  name: "Nagen",
  "Full Name": "Nagen Nayak",
  [mySym]: "mykey1",
  age: 21,
  location: "Angul",
  email: "htmlrakhi@gmail.com",
  isLoggedIn: true,
};
//console.log(JsUser.Full Name);

// console.log(JsUser["Full Name"]);
// console.log(JsUser.age);
// console.log(typeof JsUser[mySym]);

//Accessing And Changing Object Elements
JsUser.email = "htmlrakhi@chatgpt.com";
//console.log(JsUser);
//Object.freeze(JsUser)
JsUser.email = "htmlrakhi@gmail.com";
JsUser.location = "Dhenkanal";
//console.log(JsUser);

JsUser.greeting = function (){
    console.log("Hello Js User");
    
}
JsUser.greetingTwo = function()
{
    console.log(`Hello Js User, ${this.name}`)
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());


