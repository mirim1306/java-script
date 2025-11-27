const person = {};
const person2 = { job:"teacher" };
person.job=person2.job;
console.log(person.job);
person.job="student";
console.log(person.job);
delete person.job;
console.log(person.job);