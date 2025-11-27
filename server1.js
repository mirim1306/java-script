// server.js
const express = require("express");
const app = express();

app.get("/hello", (req, res) => {
  res.send("Hello Express!");
});

//(추가1) `/about` 경로 추가 → “소개 페이지입니다.” 출력  
app.get("/about", (req, res) => res.send("소개 페이지입니다."));

//(추가2) `/contact` 경로 추가 → “문의 페이지입니다.” 출력
app.get("/contact", (req, res) => res.send("문의 페이지입니다."));

// 요청 예시: http://localhost:3000/user/yoon
// 요청 예시: http://localhost:3000/user/kim
app.get("/greet", (req, res) => {
  res.send(`${req.query.name}님 안녕하세요.`);
});

// num의 제곱값 출력
app.get("/square/:num", (req, res) => {
  res.send(`${req.params.num}의 제곱값 : ${req.params.num*req.params.num}`);
});

//  “카테고리 : book, 상품번호 : 1001” 출력
app.get("/shop/:name/:num", (req, res) => {
  res.send(`카테고리 : ${req.params.name}, 상품 번호 : ${req.params.num} ${req.query.detail=1000}원입니다.`);
});

app.get('/htmlfile1', function(req, res) {
  res.sendFile(__dirname + '/index.html');
});

app.listen(3000, () => console.log("서버 실행 : http://localhost:3000"));