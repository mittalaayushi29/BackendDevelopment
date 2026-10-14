
import multiply, { PI, add } from "./math.js";

// 1. VAR, LET AND CONST
console.log("1. Variables");

var x = 10;
var x = 20;
console.log("var:", x);

let y = 10;
y = 20;
console.log("let:", y);

const z = 30;
console.log("const:", z);

if (true) {
    let blockVar = "inside";
    var funcVar = "outside";
}
console.log(funcVar);


// 2. ARROW FUNCTIONS
console.log("2. Arrow Functions");

const square = n => n * n;
const greet = () => "Hello!";
const sum = (a, b) => a + b;

console.log(square(5));
console.log(greet());
console.log(sum(3, 4));


// 3. TEMPLATE LITERALS
console.log("3. Template Literals");

const studentName = "Aayushi";
const age = 20;

console.log(`Hello ${studentName}, age ${age}`);
console.log(`Sum: ${5 + 3}`);


// 4. DESTRUCTURING
console.log("4. Destructuring");

const colors = ["red", "green", "blue"];
const [first, second, third] = colors;

console.log(first, second, third);

const person = {
    name: "Bob",
    age: 30,
    city: "Mumbai"
};

const { name, city } = person;
console.log(name, city);


// 5. SPREAD AND REST
console.log("5. Spread and Rest");

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combined = [...arr1, ...arr2];
console.log(combined);

function total(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
console.log(total(1, 2, 3, 4));


// 6. DEFAULT PARAMETERS
console.log("6. Default Parameters");

function welcome(name = "Guest") {
    return `Welcome ${name}`;
}

console.log(welcome());
console.log(welcome("Aayushi"));


// 7. CLASSES AND INHERITANCE
console.log("7. Classes");

class Animal {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }

    speak() {
        return `${this.name} says ${this.sound}`;
    }

    static info() {
        return "Animals are living beings";
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name, "Woof");
    }

    fetch() {
        return `${this.name} is fetching`;
    }
}

const dog = new Dog("Rex");

console.log(dog.speak());
console.log(dog.fetch());
console.log(Animal.info());


// 8. MODULES
console.log("8. Modules");

console.log(PI);
console.log(add(2, 3));
console.log(multiply(4, 5));


// 9. PROMISES AND ASYNC/AWAIT
console.log("9. Async/Await");

function fetchData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data loaded");
        }, 1000);
    });
}

async function loadData() {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

loadData();


// 10. OBJECT LITERALS
console.log("10. Object Literals");

const username = "Aayushi";
const userAge = 20;

const user = { username, userAge };
console.log(user);

const calculator = {
    add(a, b) {
        return a + b;
    }
};

console.log(calculator.add(5, 3));

const key = "dynamicKey";
const obj = { [key]: "value" };
console.log(obj.dynamicKey);


// 11. DOM SELECTORS
console.log("11. DOM Selectors");

const container = document.getElementById("container");
const paragraphs = document.getElementsByClassName("text");
const firstPara = document.querySelector(".text");
const allParas = document.querySelectorAll(".text");

console.log("Paragraph count:", paragraphs.length);

allParas.forEach(p => console.log(p.textContent));


// 12. DOM CONTENT MANIPULATION
console.log("12. Content Manipulation");

const heading = document.querySelector("h1");

heading.textContent = "JavaScript DOM Experiment";

firstPara.innerHTML = "<strong>Updated paragraph</strong>";


// 13. ATTRIBUTE MANIPULATION
console.log("13. Attributes");

const link = document.querySelector("#myLink");

console.log(link.getAttribute("href"));

link.setAttribute("href", "https://www.google.com");
link.setAttribute("target", "_blank");
link.setAttribute("rel", "noopener noreferrer");


// 14. STYLE MANIPULATION
console.log("14. Styles");

const box = document.querySelector(".box");

box.style.backgroundColor = "lightblue";
box.style.fontSize = "20px";
box.style.marginTop = "10px";


// 15. CREATE ELEMENT
console.log("15. Create Element");

document.getElementById("addBtn")
    .addEventListener("click", () => {

        const newDiv = document.createElement("div");
        newDiv.textContent = "New element added!";
        newDiv.classList.add("card");

        container.appendChild(newDiv);
    });


// 16. REMOVE ELEMENT
console.log("16. Remove Element");

document.getElementById("removeBtn")
    .addEventListener("click", () => {

        const element = document.querySelector(".remove-me");

        if (element) {
            element.remove();
        }
    });


// 17. DOM TRAVERSAL
console.log("17. DOM Traversal");

console.log(container.children);
console.log(container.firstElementChild);
console.log(container.lastElementChild);
console.log(firstPara.parentElement);
console.log(firstPara.nextElementSibling);


// 18. EVENT HANDLING
console.log("18. Events");

document.getElementById("clickBtn")
    .addEventListener("click", () => {
        alert("Button clicked!");
    });

document.getElementById("toggleBtn")
    .addEventListener("click", () => {
        box.classList.toggle("highlight");
    });

document.getElementById("nameInput")
    .addEventListener("input", (event) => {

        document.getElementById("output").textContent =
            `You typed: ${event.target.value}`;
    });
