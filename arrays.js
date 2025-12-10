/*Exercise #1 (sugerencia: join())
Copy the code below into your workspace:
Complete the function to print out the string: This is a sentence.*/

function printOutString() {
  let arr = ["This", "is", "a", "sentence."];
 arr = arr.join(" ");
  return arr.toString();
}



/*
xercise #2 (sugerencia map())
Write a function that:
Takes in an array of numbers.
Doubles the value of each number in the array.
Prints out the new updated array.
Example: Given an array [1, 2, 4, 5]. The output should be [2, 4, 8, 10]
*/
 const  doubleArray = () => {
  let arr2 = [1, 2, 4, 5];
  return arr2.map(num => num * 2);
};
/*
Write a program to compute the sum and product (multiplication) of an array of numbers. Print out the sum and the product.*/
const arraySumAndProduct = () => {
  let arr3 = [1, 2, 3, 4];

  const sum = arr3.reduce((acc, num) => acc + num, 0); 
  const product = arr3.reduce((acc, num) => acc * num, 1);
  return { sum, product };
}

/*


*/
const commonCourses = () => {
  let student1Courses = ['Math', 'English', 'Programming'];
let student2Courses = ['Geography', 'Spanish', 'Programming'];
  const commonCourses = student1Courses.filter(course => student2Courses.includes(course));
  return commonCourses;
}

/*Exercise #5
For each of the exercises below, assume you are starting with the following people array.*/
let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];

function arrayOperations (people) {
  //          
  //people.forEach(person => console.log(person))); // Print all people
//Write a command that prints out all of the people in the list.
//Write the command to remove "Dani" from the array.
console.log(people);
people.splice(1, 1); //
//Write the command to remove "Juan" from the array.
//Write the command to move "Luis" to the front of the array.
people.splice(2, 1); //
people.splice(1, 1); //

  people.unshift("Luis"); //    
 // data.unshift(data.splice(index, 1)[0]);
//Write the command to add your name to the end of the array.
  people.push("Gerardo"); //
//Using a loop, iterate through this array and after console.log "Maria", exit from the loop.
  for (let i = 0; i < people.length; i++) {
     console.log(people[i]);
    if (people[i] === "Maria") {
      break;
    
  }
  }
//Wrte the command that gives the indexOf where "Maria" is located.
 console.log(people.indexOf("Maria"));  
return people;
    

  //console.log(people.indexOf("Maria")); 
  //
};

//
//At the end of the exercise, there should be 4 people in the array.

//OPTIONAL: Exercise # 6
//Write a function that performs the bubble algorithm.
//Input [3, 6, 12, 5, 100, 1]
//Output [1, 3, 5, 6, 12, 100]
const bubbleSort = (arr) => {
  arr = [3, 6, 12, 5, 100, 1]
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap arr[j] and arr[j + 1]
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
};

//export { printOutString, doubleArray, arraySumAndProduct, commonCourses, arrayOperations, bubbleSort };