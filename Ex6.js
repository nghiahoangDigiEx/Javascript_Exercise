    const users = [
{ name: "John", active: true },
{ name: "Jane", active: false },
{ name: "Mike", active: true },
];
const result = users.filter(user => user.name.startsWith("J"));
console.log(result);