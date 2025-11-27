function sayHello() {
  console.log("Hello!");
}

function limitFunc(func, limit){
    let count=1;
    function limitFuncA(){
        if(limit>=count)
            func();
        else
            console.log("더 이상 실행할 수 없습니다.");
        count++;
    }
    return limitFuncA
}

// 함수 limitFunc 작성

const limitedHello = limitFunc(sayHello, 2);

limitedHello(); // "Hello!"
limitedHello(); // "Hello!"
limitedHello(); // "더 이상 실행할 수 없습니다"