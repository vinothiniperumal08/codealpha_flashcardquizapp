
const defaultCards = [
  {
    question: "What is HTML?",
    answer: "HTML stands for HyperText Markup Language."
  },
  {
    question: "What is CSS?",
    answer: "CSS stands for Cascading Style Sheets."
  },
  {
    question: "What is JavaScript?",
    answer: "JavaScript is a programming language used to make websites interactive."
  },
  {
    question: "What is an array?",
    answer: "An array stores multiple values in a single variable."
  },
  {
    question: "What is a function?",
    answer: "A function is a reusable block of code."
  }
];

// Load saved cards
let cards;

try {
  const savedCards = localStorage.getItem("flashcards");
  cards = savedCards ? JSON.parse(savedCards) : defaultCards;
  if (!Array.isArray(cards)) cards = [...defaultCards];
} catch {
  cards = [...defaultCards];
}

let currentIndex = 0;
let showingAnswer = false;
let editingIndex = null;

// HTML elements
const cardContent = document.getElementById("cardContent");
const cardLabel = document.getElementById("cardLabel");
const cardHint = document.getElementById("cardHint");
const cardNumber = document.getElementById("cardNumber");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const showAnswerBtn = document.getElementById("showAnswer");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

// Save cards to local storage
function saveCards() {
  localStorage.setItem("flashcards", JSON.stringify(cards));
}

// Display current card
function displayCard() {
  if (cards.length === 0) {
    cardContent.textContent = "No flashcards available.";
    cardLabel.textContent = "EMPTY";
    cardHint.textContent = "Add a new flashcard to start.";
    cardNumber.textContent = "Card 0 of 0";
    progressText.textContent = "0% completed";
    progressFill.style.width = "0%";

    showAnswerBtn.disabled = true;
    previousBtn.disabled = true;
    nextBtn.disabled = true;
    editBtn.disabled = true;
    deleteBtn.disabled = true;
    showAnswerBtn.textContent = "Show Answer";
    return;
  }

  const card = cards[currentIndex];

  cardContent.textContent = showingAnswer
    ? card.answer
    : card.question;

  cardLabel.textContent = showingAnswer ? "ANSWER" : "QUESTION";

  cardHint.textContent = showingAnswer
    ? "Great! Keep learning."
    : "Think and try to answer!";

  cardNumber.textContent =
    `Card ${currentIndex + 1} of ${cards.length}`;

  const progress = ((currentIndex + 1) / cards.length) * 100;

  progressText.textContent = `${Math.round(progress)}% completed`;
  progressFill.style.width = `${progress}%`;

  showAnswerBtn.textContent = showingAnswer
    ? "Show Question"
    : "Show Answer";

  previousBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === cards.length - 1;

  showAnswerBtn.disabled = false;
  editBtn.disabled = false;
  deleteBtn.disabled = false;
}

// Show or hide answer
showAnswerBtn.addEventListener("click", () => {
  showingAnswer = !showingAnswer;
  displayCard();
});

// Next card
nextBtn.addEventListener("click", () => {
  if (currentIndex < cards.length - 1) {
    currentIndex++;
    showingAnswer = false;
    displayCard();
  }
});

// Previous card
previousBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    showingAnswer = false;
    displayCard();
  }
});

// Open modal
function openModal(title) {
  modalTitle.textContent = title;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
  questionInput.value = "";
  answerInput.value = "";
  editingIndex = null;
}

// Add flashcard
addBtn.addEventListener("click", () => {
  editingIndex = null;
  questionInput.value = "";
  answerInput.value = "";
  openModal("Add Flashcard");
});

// Edit flashcard
editBtn.addEventListener("click", () => {
  if (cards.length === 0) return;

  editingIndex = currentIndex;

  questionInput.value = cards[currentIndex].question;
  answerInput.value = cards[currentIndex].answer;

  openModal("Edit Flashcard");
});

// Save new or edited card
saveBtn.addEventListener("click", () => {
  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) {
    alert("Please enter both question and answer!");
    return;
  }

  if (editingIndex === null) {
    cards.push({ question, answer });
    currentIndex = cards.length - 1;
  } else {
    cards[editingIndex] = { question, answer };
  }

  saveCards();
  showingAnswer = false;
  closeModal();
  displayCard();
});

// Delete flashcard
deleteBtn.addEventListener("click", () => {
  if (cards.length === 0) return;

  const confirmDelete = confirm(
    "Are you sure you want to delete this flashcard?"
  );

  if (!confirmDelete) return;

  cards.splice(currentIndex, 1);

  if (currentIndex >= cards.length) {
    currentIndex = Math.max(0, cards.length - 1);
  }

  showingAnswer = false;
  saveCards();
  displayCard();
});

// Cancel modal
cancelBtn.addEventListener("click", closeModal);

// Initial display
displayCard();
