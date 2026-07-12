
//Reverse a string
function reverseString(str){
    let reversed = '';
    for(let i = str.length - 1; i >= 0; i--){
        reversed += str[i];
    }   
    console.log("Reversed String:", reversed);
    //return reversed;
}   




var firstName = "John"
var companyName = 'Acme Inc.'
var mobileNumber = 1234567890
var isAutomated = true
var hasPlayWright;
console.log("First Name:", firstName)
console.log(typeof firstName);
console.log("Company Name:", companyName)
console.log(typeof companyName);
console.log("Mobile Number:", mobileNumber)
console.log(typeof mobileNumber);
console.log("Is Automated:", isAutomated)
console.log(typeof isAutomated);
console.log("Has Playwright:", hasPlayWright)
console.log(typeof hasPlayWright);