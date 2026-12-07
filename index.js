const readlineSync = require("readline-sync");

const questions = [
  {
    topic: "Variables",
    question: "What is a variable used for in JavaScript?",
    options: [
      "To store a value",
      "To repeat a block of code",
      "To display a webpage",
      "To compare two files",
    ],
    answer: "A",
  },
  {
    topic: "let",
    question: "Which statement about let is correct?",
    options: [
      "A let variable can never change",
      "A let variable can be assigned a new value",
      "let is used only for functions",
      "let prints text in the console",
    ],
    answer: "B",
  },
  {
    topic: "const",
    question: "What happens if you assign a new value to a const variable?",
    options: [
      "The value always changes",
      "The variable becomes a function",
      "The new value prints automatically",
      "JavaScript reports an error",
    ],
    answer: "D",
  },
  {
    topic: "Data types",
    question: "What is the data type of the value 42?",
    options: ["String", "Boolean", "Number", "Array"],
    answer: "C",
  },
  {
    topic: "Functions",
    question: "Which is a valid way to declare a function named greet?",
    options: [
      "function greet() {}",
      "make greet() {}",
      "greet function {}",
      "new greet function()",
    ],
    answer: "A",
  },
  {
    topic: "Arrays",
    question: "What is the index of the first item in a JavaScript array?",
    options: ["1", "0", "-1", "first"],
    answer: "B",
  },
  {
    topic: "console.log()",
    question: "What does console.log('Hello') do?",
    options: [
      "Creates a variable named Hello",
      "Stops the program",
      "Displays Hello in the console",
      "Checks if Hello is a number",
    ],
    answer: "C",
  },
  {
    topic: "Loops",
    question: "What is a loop commonly used for?",
    options: [
      "Storing a value",
      "Making a variable constant",
      "Choosing a data type",
      "Repeating a block of code",
    ],
    answer: "D",
  },
  {
    topic: "Operators",
    question: "Which operator checks that value and type are both equal?",
    options: ["=", "===", "+", "!"],
    answer: "B",
  },
  {
    topic: "Conditions",
    question: "When does the code inside an if (condition) block run?",
    options: [
      "When the condition is true",
      "Only when the condition is a string",
      "Before the condition is checked",
      "Only once in every program",
    ],
    answer: "A",
  },
];

const answers = ["A", "B", "C", "D"];
const colors = {
  teal: "#0DB39B",
  white: "#FFFFFF",
  brown: "#A76334",
  dark: "#102522",
};

// Chalk 6 is ESM-only, so use import() when require() cannot load it.
async function loadChalk() {
  try {
    const chalkModule = require("chalk");
    return chalkModule.default || chalkModule;
  } catch (error) {
    if (error.code !== "ERR_REQUIRE_ESM") {
      throw error;
    }

    const chalkModule = await import("chalk");
    return chalkModule.default;
  }
}

function centeredText(text, width) {
  const leftPadding = Math.max(0, Math.floor((width - text.length) / 2));
  return `${" ".repeat(leftPadding)}${text}`;
}

function printFrameRow(chalk, text, textColor) {
  const width = 66;
  const content = ` ${centeredText(text, width - 2).padEnd(width - 2)} `;
  const border = chalk.hex(colors.teal).bold;
  const background = chalk.bgHex(colors.dark).hex(textColor).bold;

  console.log(`${border("║")}${background(content)}${border("║")}`);
}

function printWelcome(chalk) {
  const border = `╔${"═".repeat(66)}╗`;
  const bottomBorder = `╚${"═".repeat(66)}╝`;

  console.log(chalk.hex(colors.teal).bold(`\n${border}`));
  printFrameRow(chalk, "BANO QABIL DIGITAL QUIZ GAME", colors.white);
  printFrameRow(chalk, "Test Your JavaScript Skills", colors.teal);
  printFrameRow(chalk, "LEARN • PRACTICE • GROW", colors.brown);
  console.log(chalk.hex(colors.teal).bold(bottomBorder));
  console.log(chalk.white("\n  Welcome! Answer 10 questions and do your best."));
  console.log(chalk.hex(colors.brown)("  Enter A, B, C, or D for each answer.\n"));
}

function askQuestion(chalk, question, questionIndex) {
  const questionNumber = String(questionIndex + 1).padStart(2, "0");

  console.log(chalk.hex(colors.brown).bold(`\n  QUESTION ${questionNumber}/10  |  ${question.topic}`));
  console.log(chalk.hex(colors.white).bold(`  ${question.question}\n`));

  question.options.forEach((option, optionIndex) => {
    const letter = answers[optionIndex];
    console.log(`  ${chalk.hex(colors.teal).bold(`${letter})`)} ${chalk.white(option)}`);
  });

  let choice = "";
  while (!answers.includes(choice)) {
    const input = readlineSync.question(chalk.hex(colors.teal).bold("\n  Your answer (A-D): "));
    choice = input.trim().toUpperCase();

    if (!answers.includes(choice)) {
      console.log(chalk.red("  Invalid entry. Please type A, B, C, or D."));
    }
  }

  if (choice === question.answer) {
    console.log(chalk.green.bold("\n  Correct! Well done."));
    return 1;
  }

  const correctOption = question.options[answers.indexOf(question.answer)];
  console.log(chalk.red.bold("\n  Incorrect."));
  console.log(chalk.green(`  Correct answer: ${question.answer}) ${correctOption}`));
  return 0;
}

function getMotivationalMessage(score) {
  if (score === 10) {
    return "Perfect score! Your JavaScript skills are shining.";
  }
  if (score >= 8) {
    return "Excellent work! You have a strong start in JavaScript.";
  }
  if (score >= 5) {
    return "Good effort! Keep practising and you will improve.";
  }
  return "Every expert starts somewhere. Keep learning and try again!";
}

function printResults(chalk, score) {
  const percentage = Math.round((score / questions.length) * 100);
  const border = `╔${"═".repeat(66)}╗`;
  const bottomBorder = `╚${"═".repeat(66)}╝`;

  console.log(chalk.hex(colors.brown).bold(`\n${border}`));
  console.log(chalk.hex(colors.teal).bold("                    QUIZ COMPLETE"));
  console.log(chalk.hex(colors.white).bold(`                    SCORE: ${score}/${questions.length}`));
  console.log(chalk.hex(colors.white)(`                    PERCENTAGE: ${percentage}%`));
  console.log(chalk.hex(colors.brown).bold(`\n  ${getMotivationalMessage(score)}`));
  console.log(chalk.hex(colors.brown).bold(bottomBorder));
  console.log(chalk.hex(colors.teal).bold("\n  Thank you for playing. Keep learning, practising, and growing!\n"));
}

async function main() {
  const chalk = await loadChalk();
  let score = 0;

  printWelcome(chalk);
  questions.forEach((question, index) => {
    score += askQuestion(chalk, question, index);
  });
  printResults(chalk, score);
}

main().catch((error) => {
  console.error("The quiz could not finish:", error);
  process.exitCode = 1;
});