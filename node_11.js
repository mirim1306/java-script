class Exam{
    #score=0;
    constructor(score) {
        this.#score=score;
    }
    get score() {
        if (this.#score>=60) {
            return `합격 : ${this.#score}`;
        } else {
            return "불합격";
        }
    }
    set score(v) {
        if (v>=0&&v<=100) {
            this.#score=v;
        }
    }
}

const exam1 = new Exam();

console.log(exam1.score); // 불합격
exam1.score = 85; 
console.log(exam1.score); // 합격 : 85

const exam2 = new Exam(90);
console.log(exam2.score);  // 합격 : 90
exam2.score = 40; 
exam2.score = 150; 
console.log(exam2.score); // 불합격