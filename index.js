let score = 0;
const question1 = prompt(`what is Naruto's fathers name?
[1] Minato
[2] Goku
[3] Dragon
`);

const answerSelection1 = Number(question1);
if (Number.isNaN(answerSelection1)) {
  alert("You must enter a number.");
} else if (answerSelection1 < 1 || answerSelection1 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  if (answerSelection1 === 1) {
    score = score + 1;
  }
}

const question2 = prompt(`what is Luffy's favorite food?
[1] Vegetables
[2] Bread
[3] Meat
`);

const answerSelection2 = Number(question2);
if (Number.isNaN(answerSelection2)) {
  alert("You must enter a number.");
} else if (answerSelection2 < 1 || answerSelection2 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  if (answerSelection2 === 3) {
    score = score + 1;
  }
}

const question3 = prompt(`How many Dragon Balls do you need to make a wish??
[1] 5
[2] 7
[3] 12
`);

const answerSelection3 = Number(question3);
if (Number.isNaN(answerSelection3)) {
  alert("You must enter a number.");
} else if (answerSelection3 < 1 || answerSelection3 > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  if (answerSelection3 === 2) {
    score = score + 1;
  }
}

if (score === 0) {
  alert("You got zero correct. You must not watch anime");
} else if (score < 3 && score > 0) {
  alert("You need to rewatch these anime");
} else if (score === 3) alert("100% correct. You must be a Weeb");
