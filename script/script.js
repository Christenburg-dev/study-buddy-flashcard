let deckName = document.getElementById("createDeck");
let question = document.getElementById("question");
let answer = document.getElementById("answer");
let allDeck = document.querySelector(".allDeck");
let deck = document.querySelector(".deck");
let addNewDeck = document.getElementById("add-Deck");
let Fa = document.querySelector(".fa");
let addCardBtn = document.getElementById("addCard");
let currentCardBox = document.querySelector(".currentCard");
let flipCard = document.getElementById("flipCard");
let nextBtn = document.getElementById("nextCard");
let currentIndexDisplay = document.getElementById("currentIndex");
let totalCardDisplay = document.getElementById("totalCard");
let shuffleCard = document.getElementById("shuffleCard");
let prevCard = document.getElementById("prevCard");
let delSub = document.getElementById("delSub");
let clear = document.getElementById("clear");
let delQA = document.getElementById("deleteQA");
let editCardBtn = document.querySelector(".edit");
let searchBox = document.getElementById("searchBox");
let decks = JSON.parse(localStorage.getItem("flashCardDecks")) || [];
let currentDeck = null;
let currentCard = 0;
let showingAnswer = false;

const updateCardCounter = () => {
  if (!currentDeck) {
    currentIndexDisplay.textContent = 0;
    totalCardDisplay.textContent = 0;
    return;
  }

  totalCardDisplay.textContent = currentDeck.cards.length;
  currentIndexDisplay.textContent =
    currentDeck.cards.length === 0 ? 0 : currentCard + 1;
};

const saveData = () => {
  localStorage.setItem("flashCardDecks", JSON.stringify(decks));
};

const updateDeckHeader = (name = "Select Subject") => {
  const headerText = deck.querySelector("span");
  if (headerText) {
    headerText.textContent = name;
  }
};

const showCard = () => {
  updateCardCounter();

  if (!currentDeck) {
    currentCardBox.textContent = "Select a Topic to Study";
    return;
  }

  if (currentDeck.cards.length === 0) {
    currentCardBox.textContent = "No Q/A in this topic yet";
    return;
  }

  if (currentCard < 0) {
    currentCard = currentDeck.cards.length - 1;
  } else if (currentCard >= currentDeck.cards.length) {
    currentCard = 0;
  }

  const card = currentDeck.cards[currentCard];
  currentCardBox.textContent = card
    ? showingAnswer
      ? card.answer
      : card.question
    : "No Q/A in this topic yet";
};

const toggleHideDeck = () => {
  if (decks.length === 0) {
    alert("create a subject first");
    return;
  }

  allDeck.classList.toggle("hideDeck");
  Fa.classList.toggle("caretUp");
};

const renderDecks = () => {
  allDeck.innerHTML = "";
  decks.forEach((deckObject) => {
    const p = document.createElement("p");
    p.classList.add("deckList");
    p.textContent = `${deckObject.name} (${deckObject.cards.length})`;
    deckObject.element = p;
    p.addEventListener("click", () => {
      selectDeck(deckObject);
    });
    allDeck.appendChild(p);
    const hr = document.createElement("hr");
    allDeck.appendChild(hr);
  });
};

const updateDeckList = (deckObject) => {
  if (deckObject.element) {
    deckObject.element.textContent = `${deckObject.name} (${deckObject.cards.length})`;
  }
};

const selectDeck = (deckObject) => {
  currentDeck = deckObject;
  currentCard = 0;
  showingAnswer = false;
  updateDeckHeader(deckObject.name);
  flipCard.textContent = "Show Answer";
  toggleHideDeck();
  showCard();
};

const addDeck = () => {
  const name = deckName.value.trim();
  if (name === "") {
    alert("Please create a topic first!");
    deckName.value = "";
    return;
  }

  const newDeck = {
    name,
    cards: [],
    element: null,
  };

  decks.push(newDeck);
  saveData();
  renderDecks();
  deckName.value = "";
  selectDeck(newDeck);
};

const addCard = () => {
  if (!currentDeck) {
    alert("Select a Topic First!");
    return;
  }

  const questionValue = question.value.trim();
  const answerValue = answer.value.trim();

  if (questionValue === "") {
    alert("Type a question!");
    return;
  }

  if (answerValue === "") {
    alert("Type an answer!");
    return;
  }

  currentDeck.cards.push({
    question: questionValue,
    answer: answerValue,
  });

  saveData();
  currentCard = currentDeck.cards.length - 1;
  updateDeckList(currentDeck);
  question.value = "";
  answer.value = "";
  showCard();
};

const toggleQA = () => {
  if (!currentDeck) return;
  showingAnswer = !showingAnswer;
  flipCard.textContent = showingAnswer ? "Show Question" : "Show Answer";
  showCard();
};

const nextCard = () => {
  if (!currentDeck || currentDeck.cards.length === 0) return;

  currentCard += 1;
  if (currentCard >= currentDeck.cards.length) {
    currentCard = 0;
  }
  showingAnswer = false;
  flipCard.textContent = "Show Answer";
  showCard();
};

const previousCard = () => {
  if (!currentDeck || currentDeck.cards.length === 0) return;

  currentCard -= 1;
  if (currentCard < 0) {
    currentCard = currentDeck.cards.length - 1;
  }
  showingAnswer = false;
  flipCard.textContent = "Show Answer";
  showCard();
};

const shuffleCardFn = () => {
  if (!currentDeck || currentDeck.cards.length === 0) return;

  currentCard = Math.floor(Math.random() * currentDeck.cards.length);
  showingAnswer = false;
  flipCard.textContent = "Show Answer";
  showCard();
};

const deleteCurrentCard = () => {
  if (!currentDeck) {
    alert("Select a Topic first!");
    return;
  }

  if (currentDeck.cards.length === 0) {
    alert("No Questions or Answers in this Topic!");
    return;
  }

  currentDeck.cards.splice(currentCard, 1);

  if (currentCard >= currentDeck.cards.length) {
    currentCard = currentDeck.cards.length - 1;
  }

  if (currentCard < 0) {
    currentCard = 0;
  }

  showingAnswer = false;
  saveData();
  updateDeckList(currentDeck);
  showCard();
};

const editCurrentCard = () => {
  if (!currentDeck) {
    alert("Select a Topic first!");
    return;
  }

  if (currentDeck.cards.length === 0) {
    alert("No Questions or Answers in this Topic!");
    return;
  }

  const card = currentDeck.cards[currentCard];
  const newQuestion = prompt("Edit question:", card.question);
  if (newQuestion === null) {
    return;
  }

  const newAnswer = prompt("Edit answer:", card.answer);
  if (newAnswer === null) {
    return;
  }

  card.question = newQuestion.trim() || card.question;
  card.answer = newAnswer.trim() || card.answer;

  saveData();
  updateDeckList(currentDeck);
  showCard();
};

const deleteCurrentDeck = () => {
  if (!currentDeck) return;

  decks = decks.filter((deckItem) => deckItem !== currentDeck);
  currentDeck = null;
  saveData();
  decks = JSON.parse(localStorage.getItem("flashCardDecks")) || [];
  renderDecks();
  updateDeckHeader();
  currentCardBox.textContent = "Select a Topic to Study";
  updateCardCounter();
};

const clearAll = () => {
  localStorage.removeItem("flashCardDecks");
  decks = [];
  currentDeck = null;
  currentCard = 0;
  showingAnswer = false;
  renderDecks();
  updateDeckHeader();
  currentCardBox.textContent = "Select a Topic to Study";
  updateCardCounter();
};

const searchCards = () => {
  const keyword = searchBox.value.trim().toLowerCase();

  if (!keyword) {
    if (currentDeck) {
      showCard();
    } else {
      currentCardBox.textContent = "Select a Topic to Study";
      updateCardCounter();
    }
    return;
  }

  const foundDeck = decks.find((deckItem) => {
    const deckNameMatch = deckItem.name.toLowerCase().includes(keyword);
    const cardMatch = deckItem.cards.some((card) => {
      return (
        card.question.toLowerCase().includes(keyword) ||
        card.answer.toLowerCase().includes(keyword)
      );
    });

    return deckNameMatch || cardMatch;
  });

  if (!foundDeck) {
    currentDeck = null;
    currentCard = 0;
    currentCardBox.textContent = "No matching Q/A found";
    updateCardCounter();
    return;
  }

  const foundCardIndex = foundDeck.cards.findIndex((card) => {
    return (
      card.question.toLowerCase().includes(keyword) ||
      card.answer.toLowerCase().includes(keyword)
    );
  });

  currentDeck = foundDeck;
  currentCard = foundCardIndex >= 0 ? foundCardIndex : 0;
  showingAnswer = false;
  updateDeckHeader(foundDeck.name);
  flipCard.textContent = "Show Answer";
  showCard();
};

addNewDeck.addEventListener("click", addDeck);
deck.addEventListener("click", toggleHideDeck);
addCardBtn.addEventListener("click", addCard);
flipCard.addEventListener("click", toggleQA);
nextBtn.addEventListener("click", nextCard);
prevCard.addEventListener("click", previousCard);
shuffleCard.addEventListener("click", shuffleCardFn);
delQA.addEventListener("click", deleteCurrentCard);
editCardBtn.addEventListener("click", editCurrentCard);
delSub.addEventListener("click", deleteCurrentDeck);
clear.addEventListener("click", clearAll);
searchBox.addEventListener("input", searchCards);

renderDecks();
showCard();
