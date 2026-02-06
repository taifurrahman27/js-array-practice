const friends = ['Abul', 'Babul', 'Kabul', 'Habul', 'Tajul']

console.log(friends);

const numbers = [32, 43, 75, 86, 83, 90]

friends.reverse();

console.log(friends);

const revNumbers = [];

for (num of numbers) {
    console.log(num);
    revNumbers.unshift(num)
}
console.log(revNumbers);

// reverse loop

for (let i = numbers.length - 1; i >= 0; i--) {
    const num = numbers[i];
    console.log(num);
}
