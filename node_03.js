// 함수 createChecker 작성
function createChecker(){
    const seen={};
    return function(value){
        let check=false;
        seen.forEach(element => {
            if(element==value)
                check=true;
        });
    }
}

const checker = createChecker();

console.log(checker("apple"));   // "통과"
console.log(checker("banana"));  // "통과"
console.log(checker("apple"));   // "중복"
console.log(checker("orange"));  // "통과"
console.log(checker("banana"));  // "중복"