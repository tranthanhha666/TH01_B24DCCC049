import React, { useState } from 'react';

const questions = [
  {
    question: "ReactJS dùng để làm gì?",
    options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
    answer: 1,
  },
  {
    question: "Props trong React là gì?",
    options: ["Trạng thái", "Thuộc tính truyền vào", "API", "CSS"],
    answer: 1,
  },
  {
    question: "State dùng để?",
    options: ["Quản lý dữ liệu thay đổi", "Định nghĩa Component", "Kết nối Backend", "Trang trí giao diện"],
    answer: 0,
  },
];

function QuizApp() {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [score, setScore] = useState(null);

  const selectAnswer = (qIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    const correct = answers.filter((a, i) => a === questions[i].answer).length;
    setScore(correct);
  };

  return (
    <div>
      {questions.map((q, i) => (
        <div key={i}>
          <p>{q.question}</p>
          {q.options.map((opt, j) => (
            <button
              key={j}
              onClick={() => selectAnswer(i, j)}
              disabled={answers[i] !== null}
            >
              {opt}
            </button>
          ))}
          {answers[i] !== null && (
            <p>{answers[i] === q.answer ? "Đúng" : "Sai"}</p>
          )}
        </div>
      ))}
      <button onClick={calculateScore}>Xem kết quả</button>
      {score !== null && <p>Tổng số câu đúng: {score}</p>}
    </div>
  );
}


export default QuizApp;
