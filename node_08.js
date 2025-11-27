function testFunc(){
    for(i=0;i<arguments.length;i++){
        console.log(arguments[i]);
    }
}

testFunc(1,23,3,4,45,5);