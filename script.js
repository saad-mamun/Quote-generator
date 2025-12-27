const quotes = [
  {
    text: "I’m on a whiskey diet. I’ve lost three days already.",
    author: "Tommy Cooper",
  },
  {
    text: "My wife told me to stop impersonating a flamingo. I had to put my foot down.",
    author: "Unknown",
  },
  {
    text: "I told my doctor I broke my arm in two places. He told me to stop going to those places.",
    author: "Henny Youngman",
  },
  {
    text: "Behind every great man is a woman rolling her eyes.",
    author: "Jim Carrey",
  },
  {
    text: "I haven't spoken to my wife in years. I didn't want to interrupt her.",
    author: "Rodney Dangerfield",
  },
];

const quoteText = document.getElementById("quote-text");
const authorText = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote-btn");

function getRandomQuote() {
  // Pick a random index from the array
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selectedQuote = quotes[randomIndex];

  // Update the HTML
  quoteText.innerText = `"${selectedQuote.text}"`;
  authorText.innerText = `- ${selectedQuote.author}`;
}

// Event Listener
newQuoteBtn.addEventListener("click", getRandomQuote);
