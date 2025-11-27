//1. 미들웨어 만들기
function checkTime(req, res, next) {
  const hour = new Date().getHours();
  console.log(`현재는 ${hour}시 `)
  if (hour < 9 || hour > 18) {
    return res.send("지금은 근무시간이 아닙니다.");
  }
  next();
}

//2.특정 라우트에 미들웨어 넣기
app.get("/work", checkTime, (req, res) => {
  res.send("근무시간 내 요청입니다.");
});