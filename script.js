const API_KEY = "pub_1cce873e086a4daa958701c9a778b1e1";
const BASE_URL = "https://newsdata.io/api/1/news";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const newsContainer = document.getElementById("newsContainer");
const suggestionsBox = document.getElementById("suggestions");
const languageSelect = document.getElementById("languageSelect");

let keywordsCache = [];
let currentLanguage = "en";

/* FETCH NEWS */
async function fetchNews(query = "latest") {
    newsContainer.innerHTML = "";
    keywordsCache = [];

    const url = `${BASE_URL}?apikey=${API_KEY}&q=${encodeURIComponent(
        query
    )}&language=${currentLanguage}`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        if (!data.results) return;

        data.results.forEach(article => {
                    if (article.title) {
                        keywordsCache.push(article.title.toLowerCase());
                    }

                    const card = document.createElement("a");
                    card.className = "news-card";
                    card.href = article.link;
                    card.target = "_blank";
                    card.rel = "noopener noreferrer";

                    card.innerHTML = `
                ${article.image_url ? `<img src="${article.image_url}" alt="News Image">` : ""}
                <h3>${article.title}</h3>
                <p>${article.description || ""}</p>
            `;

            newsContainer.appendChild(card);
        });
    } catch (error) {
        console.error("Error fetching news:", error);
    }
}

/* LEVENSHTEIN */
function levenshtein(a, b) {
    const dp = Array.from({ length: a.length + 1 }, () =>
        Array(b.length + 1).fill(0)
    );
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
            );
        }
    }
    return dp[a.length][b.length];
}

/* SUGGESTIONS */
function showSuggestions(value) {
    suggestionsBox.innerHTML = "";
    if (!value) {
        suggestionsBox.style.display = "none";
        return;
    }

    const input = value.toLowerCase();
    const matches = keywordsCache
        .filter(k => k.includes(input) || levenshtein(k, input) < 3)
        .slice(0, 6);

    matches.forEach(word => {
        const li = document.createElement("li");
        li.textContent = word;
        li.onclick = () => {
            searchInput.value = word;
            suggestionsBox.style.display = "none";
            fetchNews(word);
        };
        suggestionsBox.appendChild(li);
    });

    suggestionsBox.style.display = matches.length ? "block" : "none";
}

/* EVENTS */
searchInput.addEventListener("input", e =>
    showSuggestions(e.target.value)
);

searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        fetchNews(searchInput.value);
        suggestionsBox.style.display = "none";
    }
});

searchBtn.addEventListener("click", () => {
    fetchNews(searchInput.value);
    suggestionsBox.style.display = "none";
});

languageSelect.addEventListener("change", () => {
    currentLanguage = languageSelect.value;
    fetchNews(searchInput.value || "latest");
});

/* INIT */
fetchNews();