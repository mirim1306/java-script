function sumAll(...num) {
    // 코드 작성
    sum=0;
    for(i=0; i<num.length; i++){
        sum+=num[i];
    }
    return sum;
}
console.log(sumAll(2, 3, 4)); // 9
console.log(sumAll(5, 2));    // 7