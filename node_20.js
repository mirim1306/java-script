const subject = ["javascript", "java", "python", "c++", "typescript"];
const subjectJava=subject.filter(str=>str.startsWith("java"));
console.log(subjectJava); // ["javascript", "java"]