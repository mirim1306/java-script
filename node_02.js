// 함수 createChecker 작성
function createChecker(){
    const seen={};
    return function(value){
        if(seen[value]){
            return "중복";
        }else{
            seen[value]=true;
            return "통과";
        }
    };
}

const checker = createChecker();

console.log(checker("apple"));   // "통과"
console.log(checker("banana"));  // "통과"
console.log(checker("apple"));   // "중복"
console.log(checker("orange"));  // "통과"
console.log(checker("banana"));  // "중복"