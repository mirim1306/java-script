function countChars(str){
    const result={};
    str.split('').forEach(ch=>{
        result[ch]=(result[ch]||0)+1;
    });
    return result;
}
console.log(countChars('aacbbb')); // { a: 2, c: 1, b: 3 }
