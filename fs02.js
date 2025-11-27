const fs = require("fs");

// 파일 읽기 (비동기 - 콜백)
fs.readFile("sample.txt", "utf8", (err, data) => {
    if (err) {
        console.error("파일 읽기 실패:", err);
        return;
    }
    console.log("비동기 읽기:", data);


    // 파일 쓰기 (비동기 - 콜백)
    fs.writeFile("output.txt", data, "utf8", (err) => {
        if (err) {
            console.error("파일 쓰기 실패:", err);
            return;
        }
        console.log("비동기 쓰기 완료!");
    });


});

// 파일 쓰기 (비동기 - 콜백)
fs.writeFile("output.txt", "콜백 방식으로 작성!", "utf8", (err) => {
    if (err) {
        console.error("파일 쓰기 실패:", err);
        return;
    }
    console.log("비동기 쓰기 완료!");
});