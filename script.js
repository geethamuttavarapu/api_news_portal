const API_KEY = "pub_1cce873e086a4daa958701c9a778b1e1";
const BASE_URL = "https://newsdata.io/api/1/news";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const newsContainer = document.getElementById("newsContainer");
const suggestionsBox = document.getElementById("suggestions");
const languageSelect = document.getElementById("languageSelect");

let page = null;
let loading = false;
let currentQuery = "";
let currentLanguage = "en";
let keywordCache = [];

/* FETCH NEWS */
async function fetchNews(reset = false) {
    if (loading) return;
    loading = true;

    if (reset) {
        page = null;
        newsContainer.innerHTML = "";
    }

    let url = `${BASE_URL}?apikey=${API_KEY}&language=${currentLanguage}&country=in`;

    if (currentQuery) {
        url += `&q=${encodeURIComponent(currentQuery)}`;
    } else {
        url += `&category=top`; // 🔥 recommended news
    }

    if (page) url += `&page=${page}`;

    const res = await fetch(url);
    const data = await res.json();

    page = data.nextPage;

    if (!data.results) {
        loading = false;
        return;
    }

    data.results.forEach(article => {
                if (article.title) keywordCache.push(article.title.toLowerCase());

                const card = document.createElement("a");
                card.className = "news-card";
                card.href = article.link;
                card.target = "_blank";

                card.innerHTML = `
            ${article.image_url ? `<img src="${article.image_url}">` : ""}
            <h3>${article.title}</h3>
            <p>${article.description || ""}</p>
        `;

        newsContainer.appendChild(card);
    });

    loading = false;
}

/* Suggestions */
function showSuggestions(value) {
    suggestionsBox.innerHTML = "";
    if (!value) return suggestionsBox.style.display = "none";

    const matches = keywordCache
        .filter(k => k.includes(value.toLowerCase()))
        .slice(0, 6);

    matches.forEach(m => {
        const li = document.createElement("li");
        li.textContent = m;
        li.onclick = () => {
            searchInput.value = m;
            startSearch();
        };
        suggestionsBox.appendChild(li);
    });

    suggestionsBox.style.display = matches.length ? "block" : "none";
}

/* Search */
function startSearch() {
    currentQuery = searchInput.value.trim();
    fetchNews(true);
    suggestionsBox.style.display = "none";
}

/* Clear */
clearBtn.onclick = () => {
    searchInput.value = "";
    clearBtn.style.display = "none";
    currentQuery = "";
    fetchNews(true);
};

/* Events */
searchInput.addEventListener("input", e => {
    clearBtn.style.display = e.target.value ? "block" : "none";
    showSuggestions(e.target.value);
});

searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") startSearch();
});

searchBtn.onclick = startSearch;

languageSelect.onchange = () => {
    currentLanguage = languageSelect.value;
    fetchNews(true);
};

/* Infinite Scroll */
window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
        fetchNews();
    }
});

/* INIT */
fetchNews(true);