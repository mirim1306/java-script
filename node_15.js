printPerson({ name: 'yoon', age: '80' }); // yoon은 80살 입니다.'

// 코드 작성
function printPerson({name, age}){
    console.log(`${name}은 ${age}살 입니다.`);
}