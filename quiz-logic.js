import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
// Firestore functions add kiye gaye hain
import { getFirestore, doc, getDoc, setDoc, updateDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCzt6AK7KqFiRPPMxkdbkNruPIGE02-jzo",
    authDomain: "solvo-7ff26.firebaseapp.com",
    projectId: "solvo-7ff26",
    storageBucket: "solvo-7ff26.firebasestorage.app",
    messagingSenderId: "1031888612460",
    appId: "1:1031888612460:web:bd79350d570e169e7dfc49"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); // Database initialize kiya

const QUIZ_BANK = {
    'HTML': [
        { q: "Which tag is used for the largest heading?", o: ["<head>", "<h6>", "<h1>", "<header>"], a: 2 },
        { q: "What does HTML stand for?", o: ["HyperText Machine Language", "HyperText Markup Language", "HyperLink Text", "Home Tool Markup"], a: 1 },
        { q: "Which tag is used for a line break?", o: ["<break>", "<lb>", "<br>", "<hr>"], a: 2 },
        { q: "Which element is used for a dropdown list?", o: ["<list>", "<input>", "<select>", "<dropdown>"], a: 2 },
        { q: "Which tag defines an unordered list?", o: ["<ol>", "<ul>", "<li>", "<list>"], a: 1 },
        { q: "Which attribute is used to provide an image source?", o: ["href", "src", "link", "alt"], a: 1 },
        { q: "The <title> tag goes inside which section?", o: ["<body>", "<section>", "<head>", "<footer>"], a: 2 },
        { q: "Which HTML attribute specifies an alternate text for an image?", o: ["title", "alt", "src", "longdesc"], a: 1 },
        { q: "Which tag is used to create a hyperlink?", o: ["<link>", "<a>", "<href>", "<url>"], a: 1 },
        { q: "Which tag is used to define a table row?", o: ["<td>", "<th>", "<tr>", "<table>"], a: 2 },
        { q: "What is the correct HTML for making a checkbox?", o: ["<input type='check'>", "<checkbox>", "<input type='checkbox'>", "<check>"], a: 2 },
        { q: "Which tag is used to define an emphasized text?", o: ["<i>", "<italic>", "<em>", "<b>"], a: 2 },
        { q: "Which tag is used for a multi-line text input?", o: ["<input type='textbox'>", "<textarea>", "<text>", "<input type='text'>"], a: 1 },
        { q: "Which HTML5 element is used to specify a footer for a document?", o: ["<bottom>", "<section>", "<footer>", "<div>"], a: 2 },
        { q: "How can you open a link in a new tab?", o: ["target='new'", "target='_blank'", "href='new'", "window='blank'"], a: 1 },
        { q: "Which tag is used to define a list item?", o: ["<ul>", "<ol>", "<li>", "<list>"], a: 2 },
        { q: "What is the correct HTML for adding a background color?", o: ["<body bg='yellow'>", "<body style='background-color:yellow;'>", "<background>yellow</background>", "<body color='yellow'>"], a: 1 },
        { q: "Which element is used for the main content of the page?", o: ["<main>", "<content>", "<section>", "<body>"], a: 0 },
        { q: "Which tag is used to display an image?", o: ["<picture>", "<img>", "<src>", "<image>"], a: 1 },
        { q: "What is the correct tag for a numbered list?", o: ["<ul>", "<li>", "<list>", "<ol>"], a: 3 }
    ],
    'CSS': [
        { q: "How do you select an ID in CSS?", o: [".classname", "#idname", "@idname", "*"], a: 1 },
        { q: "Property to change font size?", o: ["font-style", "text-size", "font-size", "size"], a: 2 },
        { q: "What is the correct CSS syntax?", o: ["{body;color:black;}", "body:color=black;", "body {color: black;}", "{body:color=black;}"], a: 2 },
        { q: "How to add background color?", o: ["color:", "bg-color:", "background-color:", "bgColor:"], a: 2 },
        { q: "Which property is used to change the left margin?", o: ["padding-left", "margin-left", "indent", "left-margin"], a: 1 },
        { q: "How to make text bold?", o: ["font:bold", "font-weight:bold", "style:bold", "font-size:bold"], a: 1 },
        { q: "How do you select all <p> elements?", o: ["p {}", ".p {}", "#p {}", "all.p {}"], a: 0 },
        { q: "Which CSS property controls the text alignment?", o: ["text-style", "text-align", "font-align", "float"], a: 1 },
        { q: "What is the default value of the position property?", o: ["relative", "fixed", "absolute", "static"], a: 3 },
        { q: "How do you make a list not display bullet points?", o: ["list-style-type: none", "text-decoration: none", "bullet: none", "list: none"], a: 0 },
        { q: "Which property is used to change the font of an element?", o: ["font-style", "font-weight", "font-family", "font-type"], a: 2 },
        { q: "How do you add a border to an element?", o: ["border-width: 5px", "border: 5px solid red", "stroke: 5px", "border-style: solid"], a: 1 },
        { q: "Which property is used to change the color of text?", o: ["text-color", "fg-color", "color", "font-color"], a: 2 },
        { q: "Which property is used to set the spacing between lines of text?", o: ["letter-spacing", "line-height", "word-spacing", "spacing"], a: 1 },
        { q: "How do you center an element horizontally using flexbox?", o: ["align-items: center", "justify-content: center", "text-align: center", "margin: auto"], a: 1 },
        { q: "Which property is used to add space inside an element's border?", o: ["margin", "spacing", "padding", "border-spacing"], a: 2 },
        { q: "What does CSS stand for?", o: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], a: 2 },
        { q: "How do you select an element with a specific class?", o: ["#classname", ".classname", "*classname", "class:classname"], a: 1 },
        { q: "Which property is used to make an element invisible?", o: ["visibility: hidden", "display: none", "Both A and B", "None of these"], a: 2 },
        { q: "How do you group multiple selectors?", o: ["By spaces", "By commas", "By dots", "By plus signs"], a: 1 }
    ],
    'JS': [
        { q: "How to write 'Hello World' in alert box?", o: ["msg('Hello')", "alertBox('Hello')", "alert('Hello')", "display('Hello')"], a: 2 },
        { q: "Which is a constant declaration?", o: ["var", "let", "const", "fixed"], a: 2 },
        { q: "How to write a function in JS?", o: ["function:myFunc()", "function myFunc()", "function = myFunc()", "def myFunc()"], a: 1 },
        { q: "How to call a function?", o: ["call myFunc()", "myFunc()", "call function myFunc()", "execute myFunc()"], a: 1 },
        { q: "Which operator is used to assign a value?", o: ["*", "-", "=", "x"], a: 2 },
        { q: "Which event occurs when a user clicks on an element?", o: ["onmouseclick", "onmouseover", "onclick", "onchange"], a: 2 },
        { q: "How do you start a FOR loop?", o: ["for (i <= 5; i++)", "for (i = 0; i <= 5; i++)", "for i = 1 to 5", "for (i = 0; i <= 5)"], a: 1 },
        { q: "Which built-in method adds an item to the end of an array?", o: ["pop()", "push()", "shift()", "unshift()"], a: 1 },
        { q: "How do you write an IF statement in JavaScript?", o: ["if i = 5 then", "if (i == 5)", "if i == 5", "if i = 5"], a: 1 },
        { q: "Which symbol is used for comments in JS?", o: ["//", "/* */", "#", "Both // and /* */"], a: 3 },
        { q: "How do you find the number with the highest value of x and y?", o: ["Math.max(x, y)", "Math.ceil(x, y)", "top(x, y)", "Math.high(x, y)"], a: 0 },
        { q: "Which operator is used for strict equality?", o: ["==", "=", "===", "!="], a: 2 },
        { q: "What will '2' + 2 evaluate to?", o: ["4", "22", "NaN", "Error"], a: 1 },
        { q: "Which method converts a JSON string into a JS object?", o: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.convert()"], a: 1 },
        { q: "How do you declare a JavaScript variable?", o: ["v name", "variable name", "var name", "set name"], a: 2 },
        { q: "Which method is used to remove the last element from an array?", o: ["pop()", "push()", "shift()", "remove()"], a: 0 },
        { q: "How do you round a number to the nearest integer?", o: ["Math.rnd()", "Math.round()", "Math.floor()", "Math.ceil()"], a: 1 },
        { q: "Which keyword refers to the current object?", o: ["this", "self", "object", "me"], a: 0 },
        { q: "What is the result of typeof null?", o: ["'null'", "'undefined'", "'object'", "'string'"], a: 2 },
        { q: "Which function is used to parse a string to an integer?", o: ["Integer.parse()", "parseInt()", "parse()", "Number.toInt()"], a: 1 }
    ]
};

let activeQuiz = [], currentIdx = 0, userScore = 0, selectedTopic = "", selectedAnswer = null;

// Database se data fetch karne ka logic
onAuthStateChanged(auth, async (user) => {
    if (user) {
        const docRef = doc(db, "students", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            showDashboard(docSnap.data());
        } else {
            showSetup(user);
        }
        document.getElementById('loader').classList.add('hidden');
    } else { window.location.replace("index.html"); }
});

function showSetup(user) {
    document.getElementById('setupSection').classList.remove('hidden');
    document.getElementById('setupName').value = user.displayName || "";
    document.getElementById('setupRoll').value = "ROL-" + Math.floor(100000 + Math.random() * 900000);
}

function showDashboard(data) {
    document.getElementById('dashboardSection').classList.remove('hidden');
    document.getElementById('setupSection').classList.add('hidden');
    document.getElementById('navUserName').innerText = data.name;
    document.getElementById('welcomeName').innerText = data.name.split(' ')[0];
    document.getElementById('navUserRoll').innerText = data.roll;
    updateStats(data);
}

// Profile ko Database mein save karna
document.getElementById('setupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    const studentData = {
        name: document.getElementById('setupName').value,
        roll: document.getElementById('setupRoll').value,
        batch: document.getElementById('setupBatch').value,
        uid: user.uid,
        scores: []
    };
    
    try {
        await setDoc(doc(db, "students", user.uid), studentData);
        showDashboard(studentData);
    } catch (error) {
        alert("Error saving to database: " + error.message);
    }
});

window.startQuiz = (topic) => {
    selectedTopic = topic; activeQuiz = QUIZ_BANK[topic];
    currentIdx = 0; userScore = 0;
    document.getElementById('quizTopicTitle').innerText = topic + " Challenge";
    document.getElementById('quizModal').classList.remove('hidden');
    renderQuestion();
};

window.closeQuiz = () => { if(confirm("Discard current quiz progress?")) document.getElementById('quizModal').classList.add('hidden'); };

function renderQuestion() {
    const q = activeQuiz[currentIdx];
    selectedAnswer = null;
    document.getElementById('quizStep').innerText = `Question ${currentIdx + 1} of ${activeQuiz.length}`;
    document.getElementById('quizQuestion').innerText = q.q;
    const container = document.getElementById('quizOptions');
    container.innerHTML = "";
    
    q.o.forEach((opt, i) => {
        const btn = document.createElement('div');
        btn.className = "quiz-option px-6 py-4 rounded-xl text-slate-700 font-medium flex justify-between items-center";
        const textSpan = document.createElement('span');
        textSpan.textContent = opt;
        btn.appendChild(textSpan);
        btn.onclick = () => {
            selectedAnswer = i;
            document.querySelectorAll('.quiz-option').forEach(el => el.classList.remove('active-option'));
            btn.classList.add('active-option');
            document.getElementById('nextBtn').disabled = false;
            document.getElementById('nextBtn').classList.remove('opacity-50');
        };
        container.appendChild(btn);
    });
    document.getElementById('nextBtn').disabled = true;
    document.getElementById('nextBtn').classList.add('opacity-50');
}

document.getElementById('nextBtn').onclick = () => {
    if(selectedAnswer === activeQuiz[currentIdx].a) userScore++;
    if(currentIdx < activeQuiz.length - 1) { currentIdx++; renderQuestion(); } 
    else { finalizeQuiz(); }
};

// Quiz score ko database mein update karna
async function finalizeQuiz() {
    const perc = Math.round((userScore / activeQuiz.length) * 100);
    const user = auth.currentUser;
    const scoreEntry = { topic: selectedTopic, percent: perc, points: userScore * 10 };
    
    try {
        const docRef = doc(db, "students", user.uid);
        await updateDoc(docRef, {
            scores: arrayUnion(scoreEntry)
        });
        
        // Refresh data from DB to show updated stats
        const updatedSnap = await getDoc(docRef);
        alert(`Quiz Finished! You scored ${perc}%`);
        document.getElementById('quizModal').classList.add('hidden');
        showDashboard(updatedSnap.data());
    } catch (error) {
        alert("Error saving score: " + error.message);
    }
}

function updateStats(data) {
    const scores = data.scores || [];
    document.getElementById('statTotal').innerText = scores.length;
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b.percent, 0) / scores.length) : 0;
    document.getElementById('statBest').innerText = avg + "%";
    document.getElementById('statPoints').innerText = scores.reduce((a, b) => a + b.points, 0);

    let tableHtml = `<table class="w-full text-left"><thead class="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
        <tr><th class="px-8 py-4">Quiz Topic</th><th class="px-8 py-4">Score</th><th class="px-8 py-4">Status</th></tr></thead><tbody>`;
    
    if(!scores.length) {
        tableHtml += `<tr><td colspan="3" class="px-8 py-10 text-center text-slate-400">No attempts yet.</td></tr>`;
    } else {
        [...scores].reverse().forEach(s => {
            tableHtml += `<tr class="border-t border-slate-100 hover:bg-slate-50 transition">
                <td class="px-8 py-4 font-bold text-slate-700">${s.topic}</td>
                <td class="px-8 py-4 text-indigo-600 font-bold">${s.percent}%</td>
                <td class="px-8 py-4"><span class="px-3 py-1 rounded-full text-[10px] font-bold ${s.percent >= 50 ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}">${s.percent >= 50 ? 'PASSED' : 'FAILED'}</span></td>
            </tr>`;
        });
    }
    tableHtml += `</tbody></table>`;
    document.getElementById('scoreTableContainer').innerHTML = tableHtml;
}

document.getElementById('logoutBtn').onclick = () => signOut(auth).then(() => window.location.replace("index.html"));