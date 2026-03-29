#!/usr/bin/env node
// 愚人節命令列小遊戲：真假選擇題
// 執行方式：node foolsgame.js

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const questions = [
  {
    q: '愚人節是哪一天？',
    a: '4月1日',
    fake: '12月25日'
  },
  {
    q: '哪一個是愚人節的傳統活動？',
    a: '開玩笑',
    fake: '吃月餅'
  },
  {
    q: '下列哪一個是愚人節的別名？',
    a: '萬愚節',
    fake: '聖誕節'
  }
];

let score = 0;
let current = 0;

function askQuestion() {
  if (current >= questions.length) {
    console.log(`\n遊戲結束！你答對了 ${score} 題。`);
    if (score === questions.length) {
      console.log('你太聰明了，愚人節快樂！');
    } else {
      console.log('愚人節快樂！下次再來挑戰！');
    }
    rl.close();
    return;
  }
  const q = questions[current];
  // 隨機決定答案順序
  const options = Math.random() > 0.5 ? [q.a, q.fake] : [q.fake, q.a];
  console.log(`\n第${current + 1}題：${q.q}`);
  console.log(`1. ${options[0]}`);
  console.log(`2. ${options[1]}`);
  rl.question('請輸入選項編號（1或2）：', (answer) => {
    const idx = parseInt(answer.trim(), 10) - 1;
    if (options[idx] === q.a) {
      console.log('答對了！');
      score++;
    } else {
      console.log('答錯囉！');
    }
    current++;
    askQuestion();
  });
}

console.log('歡迎來到愚人節小遊戲！');
askQuestion();
