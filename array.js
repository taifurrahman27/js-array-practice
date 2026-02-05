"array declaration"
"arrayName = [ element1, element2, element3,.......]"
"array index starts from 0"

const numbers = [32, 43, 758, 86]
const friends = ["Abul", "Babul", "Kabul"]

"To find number of element, keyword 'length' is used"
console.log(numbers.length);
console.log(friends.length);

"We can call any element by it's index"
console.log(numbers[2]);
console.log(friends[2]);

"We can change element by index"
numbers[2]=75;
console.log(numbers);

"Array.isArray is used to check wheather it is an array "

"indexOf is used find the index of an element"

console.log(numbers.concat(friends));

