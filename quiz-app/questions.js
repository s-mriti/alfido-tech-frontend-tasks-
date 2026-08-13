// Each question has 4 options; correctIndex points into options[].
const QUESTIONS = [
  {
    question: "Which HTML tag is used to link an external JavaScript file?",
    options: ["<script>", "<js>", "<link>", "<javascript>"],
    correctIndex: 0,
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Model",
      "Document Oriented Model",
      "Digital Ordinance Model",
    ],
    correctIndex: 0,
  },
  {
    question: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.toObject()", "JSON.parse()", "Object.fromJSON()"],
    correctIndex: 2,
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Sun Microsystems", "Apple"],
    correctIndex: 1,
  },
  {
    question: "What is the correct way to declare a constant in JavaScript?",
    options: ["var x = 5;", "let x = 5;", "const x = 5;", "constant x = 5;"],
    correctIndex: 2,
  },
  {
    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctIndex: 0,
  },
  {
    question: "Which operator is used for strict equality in JavaScript?",
    options: ["==", "=", "===", "!=="],
    correctIndex: 2,
  },
  {
    question: "Which keyword creates a function that does not bind its own `this`?",
    options: ["function", "class", "arrow function (=>)", "constructor"],
    correctIndex: 2,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Styled Sections",
      "Colorful Style Sheets",
    ],
    correctIndex: 0,
  },
  {
    question: "Which method is used to select an element by its id in the DOM?",
    options: [
      "document.querySelectorId()",
      "document.getElementById()",
      "document.getById()",
      "document.selectId()",
    ],
    correctIndex: 1,
  },
];
