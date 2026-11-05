// setInterval() kya hai?
// Ye JavaScript ka built-in function hai.
// Iska kaam kisi function ko fixed time interval ke baad baar-baar execute karna hai.
// example
// setInterval(() => {
//   console.log("Hello");
// }, 3000);

setInterval(function, delay);//syntax
//setInterval() ke 2 main parameters hote hain.
//function	Jo function baar-baar execute karwana hai
//delay	Kitne milliseconds ke interval par execute karwana hai

//1000 = 1 second
//2000 = 2 seconds
//3000 = 3 seconds
//5000 = 5 seconds

// clearInterval() kyun use hoga?
// Socho Admin Panel band ho gaya, lekin setInterval() abhi bhi API call kar raha hai.
// Isse unnecessary API requests hoti rahengi.
// Isliye clearInterval() se hum interval stop karenge.
// example
// const abc = setInterval(() => {
//   console.log("Hello");
// }, 3000);
// clearInterval(abc); //clearInterval() mein hum directly function pass nahi karte. Ismein setInterval() se mila hua ID pass karte hain.

example
const interval = setInterval(() => {
  console.log("Hello");
}, 3000);

return () => clearInterval(interval);


