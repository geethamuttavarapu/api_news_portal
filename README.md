# 📰 API News Portal

A responsive **Live News Portal** built using HTML, CSS, and JavaScript. The application fetches news articles dynamically from the **NewsData.io API** and allows users to search for news, select different languages, and browse continuously updated articles.

## 🌐 Live Demo

**[View Live News Portal](https://geethamuttavarapu.github.io/api_news_portal/)**

---

## 📌 About the Project

The **API News Portal** is a frontend web application designed to provide users with a simple and convenient way to discover current news.

The application integrates the **NewsData.io REST API** to fetch news articles related to India. Users can browse top news, search for specific topics, select their preferred language, and open the original news article directly from the portal.

The project demonstrates practical implementation of **REST API integration, asynchronous JavaScript, dynamic DOM manipulation, search functionality, and infinite scrolling**.

---

## ✨ Features

### 📰 Live News

* Fetches current news articles using the NewsData.io API.
* Displays article titles, descriptions, and images.
* Shows top news from India when no search query is provided.
* Clicking a news card opens the original article in a new browser tab.

### 🔍 News Search

Users can search for news articles using keywords.

For example:

```text
Technology
Sports
Business
Education
Artificial Intelligence
```

### 🌐 Multi-Language Support

The portal allows users to select news in different languages:

* 🇬🇧 English
* 🇮🇳 Hindi
* 🇮🇳 Telugu
* 🇮🇳 Tamil
* 🇮🇳 Kannada

### 💡 Search Suggestions

The application provides suggestions while typing by using previously loaded news headlines.

Users can select a suggestion to immediately search for the related news.

### 🔄 Infinite Scrolling

More news articles are automatically loaded as the user approaches the bottom of the page.

The application uses the API's `nextPage` value to retrieve additional news articles.

### 🧹 Search Clearing

A clear button allows users to quickly remove their current search query and return to the top news feed.

### 📱 Responsive Design

The news cards are displayed using a responsive CSS grid that automatically adapts to different screen sizes.

---

## 🛠️ Technologies Used

| Technology          | Purpose                                |
| ------------------- | -------------------------------------- |
| **HTML5**           | Structure of the web application       |
| **CSS3**            | Styling, layout, and responsive design |
| **JavaScript**      | Application logic and dynamic content  |
| **NewsData.io API** | Fetching news articles                 |
| **GitHub Pages**    | Hosting and deployment                 |

---

## 📂 Project Structure

```text
api_news_portal/
│
├── index.html
├── script.js
├── style.css
└── README.md
```

### File Description

**`index.html`**

Contains the structure of the News Portal, including:

* Page heading and subtitle
* Language selector
* Search input
* Search button
* Search suggestions
* News container

**`script.js`**

Handles the application's functionality, including:

* News API requests
* News search
* Language selection
* Search suggestions
* Dynamic news card creation
* Search clearing
* Infinite scrolling
* Pagination using the API's `nextPage`

**`style.css`**

Controls:

* Dark-themed interface
* Search bar styling
* Language selector
* News card layout
* Responsive grid
* Hover effects
* Search suggestions

---

## ⚙️ How the Application Works

The application follows a simple API-driven workflow:

```text
User Opens Website
        ↓
JavaScript Sends API Request
        ↓
NewsData.io API
        ↓
News Data Returned as JSON
        ↓
JavaScript Processes the Response
        ↓
News Cards Created Dynamically
        ↓
Articles Displayed on the Website
```

### Search Workflow

```text
User Enters Search Query
        ↓
Search Button / Enter Key
        ↓
Search Query Sent to API
        ↓
Relevant News Retrieved
        ↓
News Results Displayed
```

### Language Workflow

```text
User Selects Language
        ↓
Language Parameter Updated
        ↓
API Request Sent
        ↓
News in Selected Language Retrieved
        ↓
News Feed Updated
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/GeethaMuttavarapu/api_news_portal.git
```

### 2. Navigate to the Project

```bash
cd api_news_portal
```

### 3. Configure the News API

The application uses the **NewsData.io API** to retrieve news articles.

Create your own API key from NewsData.io and configure it securely rather than committing the key directly to `script.js`.

> ⚠️ **Security:** Never publish a real API key in a public GitHub repository. If an API key has already been committed publicly, revoke or regenerate it and replace it with a secure configuration.

### 4. Run the Application

Since this is a frontend project, you can open `index.html` directly in a browser.

Alternatively, you can run it using **VS Code Live Server**.

---

## 🌍 Deployment

The project is deployed using **GitHub Pages**.

### Live Website

**[API News Portal](https://geethamuttavarapu.github.io/api_news_portal/)**

---

## 🎯 Project Objectives

The main objectives of this project are:

* To build a practical API-based web application.
* To understand REST API integration using JavaScript.
* To retrieve and process JSON data.
* To dynamically generate web content using JavaScript.
* To implement news search functionality.
* To provide multi-language news support.
* To implement infinite scrolling and API pagination.
* To develop a responsive and user-friendly interface.

---

## 📚 Key Learning Outcomes

Through this project, I gained practical experience in:

* HTML5 webpage development
* CSS3 responsive design
* JavaScript DOM manipulation
* Asynchronous programming using `async/await`
* REST API integration
* Fetch API
* JSON data processing
* Dynamic HTML generation
* Search functionality
* Event handling
* API pagination
* Infinite scrolling
* GitHub Pages deployment

---

## 🔮 Future Enhancements

Possible future improvements include:

* Add news categories such as Technology, Sports, Business, and Entertainment.
* Add dark/light mode switching.
* Add article bookmarking.
* Add user-specific news preferences.
* Add loading animations.
* Add better API error handling.
* Add date and source filters.
* Improve API key security using a backend service.
* Add a dedicated article details page.
* Add personalized news recommendations.

---

## 👩‍💻 Author

**Geetha M**

B.Tech – Data Science

**GitHub:** [GeethaMuttavarapu](https://github.com/GeethaMuttavarapu)

---

## 📄 License

This project was developed for **educational and portfolio purposes**.
