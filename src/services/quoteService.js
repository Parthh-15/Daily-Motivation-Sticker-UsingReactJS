// Curated fallback quotes
const FALLBACK_QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "What you do speaks so loudly that I cannot hear what you say.", author: "Ralph Waldo Emerson" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The mind is everything. What you think you become.", author: "Buddha" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
  { text: "If you tell the truth, you don't have to remember anything.", author: "Mark Twain" },
  { text: "A friend is someone who knows all about you and still loves you.", author: "Elbert Hubbard" },
  { text: "To live is the rarest thing in the world. Most people exist, that is all.", author: "Oscar Wilde" },
  { text: "Without music, life would be a mistake.", author: "Friedrich Nietzsche" },
  { text: "We accept the love we think we deserve.", author: "Stephen Chbosky" },
  { text: "The only thing we have to fear is fear itself.", author: "Franklin D. Roosevelt" },
  { text: "It does not do to dwell on dreams and forget to live.", author: "J.K. Rowling" },
];

let lastIndex = -1;

function getRandomFallback() {
  let index;
  do {
    index = Math.floor(Math.random() * FALLBACK_QUOTES.length);
  } while (index === lastIndex && FALLBACK_QUOTES.length > 1);
  lastIndex = index;
  return FALLBACK_QUOTES[index];
}

// Try multiple APIs for reliability
const APIS = [
  {
    url: "https://api.quotable.io/quotes/random",
    parse: (data) => {
      const q = Array.isArray(data) ? data[0] : data;
      return { text: q.content || q.text, author: q.author || "Unknown" };
    },
  },
  {
    url: "https://dummyjson.com/quotes/random",
    parse: (data) => ({
      text: data.quote,
      author: data.author || "Unknown",
    }),
  },
  {
    url: "https://zenquotes.io/api/random",
    parse: (data) => {
      const q = Array.isArray(data) ? data[0] : data;
      return { text: q.q, author: q.a || "Unknown" };
    },
  },
];

export async function fetchQuote() {
  for (const api of APIS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);

      const res = await fetch(api.url, { signal: controller.signal });
      clearTimeout(timeout);

      if (!res.ok) continue;

      const data = await res.json();
      const quote = api.parse(data);

      if (quote.text && quote.text.length > 0) {
        return quote;
      }
    } catch {
      continue;
    }
  }

  // All APIs failed — use fallback
  return getRandomFallback();
}
