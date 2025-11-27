function Car(brand, year) {
	//생성자 함수 작성
    this.brand=brand;
    this.year=year;
}

// 프로토 타입에 메서드 추가 작성
Car.prototype.age=function(cucurrentYear){
    return cucurrentYear-this.year;
}

const myCar = new Car("Hyundai", 2020);
console.log(myCar.age(2025)); // 5  : 2025년  5 출력