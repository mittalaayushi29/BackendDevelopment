# Backend Development

A collection of laboratory experiments, practical exercises, and assessment projects completed as part of the **Backend Development** course. The work covers frontend fundamentals, modern JavaScript, Python and Node.js backend development, server-side rendering, databases, and web APIs.

## Repository Navigation

### Theory

- [Theory materials]
1. Assignment-1[Assignment-1](./THEORY/ASSIGNMENT%20-1/index.html)
2. Assignment-2[Assignment-2]()
3. backend-project[backend-project](./THEORY/backend-project/package-lock.json)
### Laboratory Experiments

| Experiment | Topic | Files |
|---|---|---|
| 01 | HTML5 Elements | [Experiment 1](./Lab/LAB%201/experiment1.html) |
| 02 | Cascading Style Sheets | [Experiment 2](./Lab/LAB%202/index.html) |
| 03 | Responsive Web Design | [Experiment 3](./Lab/LAB%203/index.html) |
| 04 | Bootstrap and Tailwind CSS | [Experiment 4](./Lab/EXPERIMENT%204/tailwind.html) |
| 05 | JavaScript Arrays, Objects and Functions | [Experiment 5](./Lab/EXPERIMENT%205/index.html) |
| 07–08 | **JavaScript ES6+ and DOM Manipulation (Combined)** | [Experiment 7–8](./Lab/EXPERIMENT%207-8%20COMBINED/index.html) |
| 12(A) | Sessions and Cookies | [Experiment 12(A)](./Lab/Experiment_12_a/README.md) |
| 12(B) | Sessions and Cookies | [Experiment 12(B)](./Lab/EXPERIMENT%2012(B)/) |
| 13(A) | Backend Development Lab | [Experiment 13(A)](./Lab/EXPERIMENT%2013(a)/) |
| 13(B) | Backend Development Lab | [Experiment 13(B)](./Lab/EXPERIEMENT%2013(b)/) |
| 14 | Backend Development Lab | [Experiment 14](./Lab/Experiment%2014/) |

> **Note:** Navigation links retain the existing folder names supplied for this repository. The Experiment 01 link currently points to the CMS project README; verify that it is the intended location.

### Assessment Project

- [Mid-Semester Simple Blog CMS](./Lab/MidExam%20cms%20project/)

## Technologies Covered

| Area | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Flexbox, Media Queries, Bootstrap, Tailwind CSS |
| JavaScript | ES6+, DOM manipulation, events, modules, promises, async/await |
| Backend | Python, Flask, FastAPI, Node.js, Express.js |
| Templates / SSR | Jinja2, EJS |
| Databases | MongoDB, PyMongo, PostgreSQL |
| Web concepts | HTTP, RESTful APIs, CRUD, sessions, cookies |
| Tools | Visual Studio Code, Git, GitHub, Live Server, WSL |

## Laboratory Experiments

### Experiment 01 – HTML5 Elements

Creation of a structured HTML5 webpage demonstrating semantic elements, forms, tables, lists, multimedia, accessibility features, and modern input types.

### Experiment 02 – Cascading Style Sheets

Implementation of inline, internal, and external CSS, element/class/ID selectors, and styling techniques.

### Experiment 03 – Responsive Web Design

Development of a responsive webpage using HTML5, CSS3, Flexbox, and Media Queries without external CSS frameworks.

### Experiment 04 – Bootstrap and Tailwind CSS

Implementation of responsive webpages using Bootstrap and Tailwind CSS, comparing component-based and utility-first styling approaches.

### Experiment 05 – JavaScript Arrays, Objects and Functions

Programs demonstrating arrays, objects, functions, iteration, object methods, and arrow functions.

### Experiment 07–08 (Combined) – JavaScript ES6+ and DOM Manipulation

A combined practical experiment demonstrating modern JavaScript syntax and interactive webpage behavior through the Document Object Model (DOM).

**Part A — ES6+ JavaScript**

- `var`, `let`, and `const`: scope, redeclaration, and reassignment
- Arrow functions and lexical `this`
- Template literals and interpolation
- Array and object destructuring
- Spread and rest syntax
- Default function parameters
- Classes, constructors, inheritance, `super`, and static methods
- ES modules using `import` and `export`
- Promises and `async`/`await`
- Enhanced object literals and computed property names

**Part B — DOM and Events**

- DOM structure and element selection
- `getElementById()`, `getElementsByClassName()`, `getElementsByTagName()`, `querySelector()`, and `querySelectorAll()`
- `textContent`, `innerText`, and `innerHTML`
- Reading, setting, and removing attributes
- Inline styles and `classList`
- Creating, inserting, and removing elements
- Parent, child, and sibling traversal
- Event handling using `onclick` and `addEventListener()`
- Mouse, keyboard, click, and input events

**Experiment files**

```text
Lab/EXPERIMENT 7-8 COMBINED/
├── index.html    # Interactive webpage
├── script.js     # ES6+ examples and DOM interactions
└── math.js       # Example ES module
```

**How to run**

1. Open the repository in Visual Studio Code.
2. Navigate to `Lab/EXPERIMENT 7-8 COMBINED/`.
3. Open `index.html` using the **Live Server** extension (required for convenient local ES module loading).
4. Open browser Developer Tools (`F12`) and select **Console** to inspect JavaScript output.
5. Use the webpage buttons and input controls to test DOM manipulation and event handling.

**Expected result:** ES6+ examples execute in the browser console, and user interactions dynamically update the webpage without reloading it.

### Experiment 12 – Sessions and Cookies

Exercises involving session and cookie management using Node.js and Express.js to demonstrate state management in web applications.

### Experiments 13 and 14 – Backend Development

Additional practical exercises covering backend development concepts. Refer to the linked folders for their implementations.

## Mid-Semester Lab Project – Simple Blog CMS

A **Simple Blog Content Management System** developed for the Backend Development lab assessment.

**Technology stack:** Python, Flask, Jinja2, MongoDB, PyMongo, HTML, and CSS.

**Features:**

- Create blog posts
- Display all posts and view individual posts
- Validate forms on the server
- Automatically record creation timestamps
- Persist posts in MongoDB
- Retrieve posts using MongoDB ObjectIds
- Render HTML pages using Jinja2

[Explore the CMS project](./Lab/MidExam%20cms%20project/)

## Repository Structure

```text
BackendDevelopment/
├── Lab/
│   ├── LAB 2/
│   ├── LAB 3/
│   ├── EXPERIMENT 4/
│   ├── EXPERIMENT 5/
│   ├── EXPERIMENT 7-8 COMBINED/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── math.js
│   ├── EXPERIMENT 12(A)/
│   ├── EXPERIMENT 12(B)/
│   ├── EXPERIMENT 13(a)/
│   ├── EXPERIEMENT 13(b)/
│   ├── Experiment 14/
│   └── MidExam cms project/
├── THEORY/
├── .gitignore
└── README.md
```

> The tree reflects the supplied directory names and the intended Experiment 7–8 files. Check the local repository for any additional files or differences in capitalization.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/mittalaayushi29/BackendDevelopment.git
cd BackendDevelopment
code .
```

For frontend experiments, open the relevant HTML file with Live Server. For Python or Node.js projects, follow any experiment-specific setup instructions and install the required dependencies.

## Author

**Aayushi Mittal**  
Backend Development Laboratory  
GitHub: [@mittalaayushi29](https://github.com/mittalaayushi29)

---

*Academic coursework and practical implementations for Backend Development.*
