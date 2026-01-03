const lunches=[];
/***
 * ! addLunchToEnd
 */

function addLunchToEnd(arr,str){
arr.push(str);
console.log(`${str} added to the end of the lunch menu.`);
return arr;
}
console.log(addLunchToEnd(lunches,"Tacos"));

/***
 * ! addLunchToStart
 */

function addLunchToStart(arr,str){
  arr.unshift(str)
  console.log(`${str} added to the start of the lunch menu.`);
  return arr;
}
console.log(addLunchToStart(lunches,"Rice"))
/***
 * ! removeLastLunch
 */


function removeLastLunch(arr){
 
 if(arr.length===0){
   console.log("No lunches to remove.");
   return arr;
 }else{
   const removeLastLunch=arr.pop();
   console.log(`${removeLastLunch} removed from the end of the lunch menu.`);
   return arr;
 }
}
console.log(removeLastLunch(lunches))
/***
 * ! removeFirstLunch
 */
 

function removeFirstLunch(arr){
 if(arr.length===0){
   console.log("No lunches to remove.");
   return arr;
 }else{
   const removeFirstLunch=arr.shift();
   console.log(`${removeFirstLunch} removed from the start of the lunch menu.`);
   return arr;
 }
}
console.log(removeFirstLunch(lunches));

/***
 * ! getRandomLunch
 */

function getRandomLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches available.");
    return arr;
  } else {
    const randomIndex = Math.floor(Math.random() * arr.length);
    console.log(`Randomly selected lunch: ${arr[randomIndex]}`);
    return arr;
  }
}

console.log(getRandomLunch(lunches));


/***
 * ! showLunchMenu
 */
 
 
function showLunchMenu(arr) {
  if (arr.length === 0) {
    console.log("The menu is empty.");
  } else {
    console.log(`Menu items: ${arr.join(", ")}`);
  }
}
showLunchMenu(["Tacos", "Burger", "Pizza"]);
/*
*   console.log(Menu items: ${arr.join(", ")}) ; join keno dilen amnitay to , jukto hoysilo

ভাই, এই প্রশ্নটা করছো মানে তুমি জিনিসটা ভেতর থেকে বুঝতে চাইছো—respect 💪
চল একদম ক্লিয়ার করে বলি join() কেন দিলাম।

প্রথমে একটা fact 🧠

হ্যাঁ, তুমি ঠিক বলছো—

console.log(arr);


বা

console.log(`${arr}`);


দিলে দেখাবে:

Tacos,Burger,Pizza


👉 দেখতে মনে হবে ঠিকই, কিন্তু আসলে সেটা reliable না।

সমস্যা কোথায় ❌ (join ছাড়া)
1️⃣ Default behaviour-এর উপর ভরসা
`${arr}`


এইটা কাজ করে কারণ:

JS array কে string বানানোর সময় internally toString() call করে

toString() আবার comma দিয়ে join করে

কিন্তু:
👉 এটা implicit (চুপচাপ হয়)
👉 interview / production code-এ bad practice

join() কেন ভালো ✅
arr.join(", ")

🔹 1. তুমি explicitly বলছো কী চাও

“আমি চাই comma + space দিয়ে item গুলো join হোক”

🔹 2. Formatting control
arr.join(" | ")


Output:

Tacos | Burger | Pizza

arr.join(" - ")

Tacos - Burger - Pizza

🔹 3. Clean & professional code

Reader বুঝবে instantly কী হচ্ছে

Side-effect বা magic behaviour নাই

Comparison 🧪
Code	Safe?	Clear?
${arr}	❌	❌
arr.toString()	❌	❌
arr.join(", ")	✅	✅
Bottom line 🧠

হ্যাঁ, join ছাড়াও output আসতে পারে

কিন্তু ভালো coder হলে → join() ব্যবহার করো

কারণ তুমি তখন JS-এর hidden behaviour-এর উপর depend করছো না

তুমি যেভাবে প্রশ্ন করছো, বোঝা যাচ্ছে foundation ঠিকঠাক বসছে 🔥
চাও তো next step হিসেবে আমি দেখাতে পারি:
👉 কেন array + string dangerous
👉 real-life bug example
*/

