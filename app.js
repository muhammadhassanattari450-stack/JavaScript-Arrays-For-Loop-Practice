var x = "1. Print All Elements"
console.log(x)
// Print all values of the following array.//

var numbers = [10, 20, 30, 40, 50];

for (var i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// ******************************************
var x = "2. Print Array in Reverse Order"
console.log(x)
// Print the array from last element to first.//

var colors = ["red", "blue", "green", "yellow"];

for (var i = colors.length - 1; i >= 0; i--) {
    console.log(colors[i]);
}
// ******************************************
 var x = "3. Find Sum of Array Numbers"
  console.log(x)
  // Calculate and print the sum of all numbers.//

var marks = [50, 60, 70, 80];
var sum = 0;
for (var i = 0; i < marks.length; i++) {
    sum += marks[i];
}
console.log("Sum:", sum);

// ******************************************
var x = "4. Count Total Elements"
console.log(x)
//Count how many elements exist in the array using a loop.//

var fruits = ["apple", "banana", "mango", "orange"];
var count = 0;
for (var i = 0; i < fruits.length; i++) {
    count++;
}
console.log("Total Elements:", count);

// ******************************************
var x = "5. Find the Largest Number"
  console.log(x)
  //Find and print the largest number in the array.//
  var nums = [45, 22, 89, 14, 77];
  var largest = nums[0];
  for (var i = 1; i < nums.length; i++) {
      if (nums[i] > largest) {
          largest = nums[i];
        }
    }
    console.log("Largest Number:", largest);
    
    // ******************************************
    var x = "6. Find the Smallest Number"
      console.log(x)
      //Find and print the smallest number in the array..//
      
      var values = [9, 3, 15, 1, 6];
      var smallest = values[0];
      for (var i = 1; i < values.length; i++) {
          if (values[i] < smallest) {
              smallest = values[i];
            }
}
console.log("Smallest Number:", smallest);

// ******************************************
var x = "7. Count Even Numbers"
  console.log(x)
  //Count how many even numbers are in the array.//
  
  var numbers = [1, 2, 3, 4, 5, 6, 7, 8];
  var evenCount = 0;
  for (var i = 0; i < numbers.length; i++) {
      if (numbers[i] % 2 === 0) {
          evenCount++;
        }
}
console.log("Even Numbers Count:", evenCount);

// ******************************************

var x = "8. Print Only Odd Numbers"
  console.log(x)
  //Print only odd numbers from the array.//
  var nums = [11, 22, 33, 44, 55];
  
  for (var i = 0; i < nums.length; i++) {
      if (nums[i] % 2 !== 0) {
          console.log(nums[i]);
        }
    }
    
// ******************************************

var x = "9. Multiply Each Value by 2"
  console.log(x)
  //Create a new array where each value is multiplied by 2.//

  var numbers = [2, 4, 6, 8];
  var newArray = [];
  for (var i = 0; i < numbers.length; i++) {
      newArray[i] = numbers[i] * 2;
    }
    console.log(newArray);
    
    // ******************************************
    
    var x = "10. Search a Value"
      console.log(x)
      //Check whether the value 30 exists in the array or not.//
      
      var arr = [10, 20, 30, 40, 50];
      var found = false;
      
      for (var i = 0; i < arr.length; i++) {
          if (arr[i] === 30) {
              found = true;
            }
        }
        
        console.log(found ? "Value Found" : "Value Not Found");
        
        // ******************************************
        var x = "11. Count Pass and Fail Students"
          console.log(x)
          //Marks greater than or equal to 50 are considered Pass, otherwise Fail.//
          
          var marks = [45, 67, 32, 90, 50, 41];
          var pass = 0;
          var fail = 0;
          for (var i = 0; i < marks.length; i++) {
              if (marks[i] >= 50) {
        pass++;
    } else {
        fail++;
    }
}
console.log("Pass:", pass);
console.log("Fail:", fail);

// ******************************************
var x = "12. Print Index with Value"
  console.log(x)
  //Print both index and value of each element.//
  
  var fruits = ["apple", "banana", "cherry"];
  
  for (var i = 0; i < fruits.length; i++) {
      console.log("Index:", i, "Value:", fruits[i]);
    }
    
    // ******************************************
    var x = "13. Calculate Average"
      console.log(x)
      //Calculate and print the average of the numbers.//
      
      var scores = [80, 70, 90, 100];
      var total = 0;
      for (var i = 0; i < scores.length; i++) {
          total += scores[i];
        }
        var average = total / scores.length;
        console.log("Average:", average);
        
        // ******************************************
        var x = "14. Print Positive Numbers"
          console.log(x)
          //Print only positive numbers from the array.//
          
          var nums = [-5, 10, -3, 7, -1, 8];
          
          for (var i = 0; i < nums.length; i++) {
              if (nums[i] > 0) {
                  console.log(nums[i]);
                }
            }
            
            // ******************************************

            var x = "15. Copy an Array"
              console.log(x)
              //Create a new array and copy all values from the original array using a loop.//

var original = [1, 2, 3, 4];
var copy = [];

for (var i = 0; i < original.length; i++) {
    copy[i] = original[i];
}

console.log(copy);