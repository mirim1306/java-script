class Animal{
     constructor(type, age=0){
          this.type=type;
          this.age=age;
     }
     addAge(){
          this.age+=1;
     }
}
class Dog extends Animal{
     constructor(type, age){
          super(type, age);
     }
}
class Cat extends Animal{
     constructor(type, age, color=""){
          super(type, age);
          this.color=color;
     }
     chColor(color){
          this.color=color;
     }
}

const 강아지1 = { type : '말티즈', age : 1  }; 
const 강아지2 = { type : '진돗개', age : 2  };
const 고양이1 = { type : '코숏', color : 'white', age : 5 }; 
const 고양이2 = { type : '러시안블루', color : 'brown', age : 2 }