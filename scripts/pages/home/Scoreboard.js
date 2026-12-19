export default function Scoreboard() {
  ScoreCol(document.getElementById("home-col"));
  ScoreCol(document.getElementById("guest-col"));
}

function ScoreCol(root) {
  //Score
  let score = 0;

  const scoreEl = root.querySelector("[data-score]");

  function renderScore() {
    scoreEl.textContent = score;
  }

  //Actions
  const addOneBtn = root.querySelector("[data-add-one]");
  const addTwoBtn = root.querySelector("[data-add-two]");
  const addThreeBtn = root.querySelector("[data-add-three]");

  addOneBtn.addEventListener("click", handleAddOneClick);
  addTwoBtn.addEventListener("click", handleAddTwoClick);
  addThreeBtn.addEventListener("click", handleAddThreeClick);

  function handleAddOneClick() {
    score = incrementScoreBy(score, 1);
    renderScore();
  }

  function handleAddTwoClick() {
    score = incrementScoreBy(score, 2);
    renderScore();
  }

  function handleAddThreeClick() {
    score = incrementScoreBy(score, 3);
    renderScore();
  }
}

export function incrementScoreBy(score, by) {
  return score + by;
}
