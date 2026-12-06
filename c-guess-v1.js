// ג - משחק ניחושים V1
let playAgain = true;
while (playAgain) {
  const secret = Math.floor(Math.random() * 20) + 1;
  let guesses = 0;
  let guessedCorrectly = false;

  while (!guessedCorrectly) {
    const answer = prompt("נחשי מספר בין 1 ל-20:");
    if (answer === null) {
      alert("המשחק הסתיים.");
      break;
    }

    const guess = Number(answer);
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
      alert("נא להקליד מספר שלם בין 1 ל-20.");
      continue;
    }

    guesses++;
    if (guess < secret) {
      alert("נמוך מדי. נסי מספר גדול יותר.");
    } else if (guess > secret) {
      alert("גבוה מדי. נסי מספר קטן יותר.");
    } else {
      guessedCorrectly = true;
    }
  }

  if (guessedCorrectly) {
    let result;
    if (guesses <= 3) result = "מדהים!";
    else if (guesses <= 6) result = "יפה מאוד";
    else result = "אפשר לשפר";

    const message = `${result} ניחשת אחרי ${guesses} ניסיונות`;
    alert(message);
    console.log(message);
  }
  playAgain = confirm("לשחק שוב?");
}
