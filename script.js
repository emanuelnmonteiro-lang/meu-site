// ===== CONFIG FIREBASE (COLE A SUA AQUI) =====
const firebaseConfig = {
    apiKey: "XXXX",
    authDomain: "XXXX",
    projectId: "XXXX"
    };
    
    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    
    // ===== VARIÁVEIS =====
    let user = "";
    let room = "geral";
    let isPrivate = false;
    
    // ===== LOGIN =====
    function login() {
    user = document.getElementById("username").value;
    
    ```
    if (user.trim() === "") {
        alert("Digite seu nome");
        return;
    }
    
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("chatScreen").style.display = "flex";
    
    loadMessages();
    ```
    
    }
    
    // ===== TROCAR SALA =====
    function setRoom(r) {
    room = r;
    isPrivate = false;
    
    ```
    document.getElementById("chatBox").innerHTML = "";
    
    loadMessages();
    ```
    
    }
    
    // ===== CHAT PRIVADO =====
    function startChat() {
    const otherUser = document.getElementById("newUser").value;
    
    ```
    if (!otherUser) return;
    
    isPrivate = true;
    room = [user, otherUser].sort().join("_");
    
    addUserToList(otherUser);
    loadMessages();
    ```
    
    }
    
    // ===== LISTA DE USUÁRIOS =====
    function addUserToList(name) {
    const list = document.getElementById("userList");
    
    ```
    const btn = document.createElement("button");
    btn.textContent = name;
    
    btn.onclick = () => {
        isPrivate = true;
        room = [user, name].sort().join("_");
        loadMessages();
    };
    
    list.appendChild(btn);
    ```
    
    }
    
    // ===== ENVIAR =====
    function sendMessage() {
    const input = document.getElementById("messageInput");
    
    ```
    if (input.value.trim() === "") return;
    
    db.collection("messages").add({
        text: input.value,
        user: user,
        room: room,
        private: isPrivate,
        time: Date.now()
    });
    
    input.value = "";
    ```
    
    }
    
    // ===== CARREGAR =====
    function loadMessages() {
    db.collection("messages")
    .where("room", "==", room)
    .orderBy("time")
    .onSnapshot(snapshot => {
    
    ```
        const chatBox = document.getElementById("chatBox");
        chatBox.innerHTML = "";
    
        snapshot.forEach(doc => {
            const msg = doc.data();
    
            const div = document.createElement("div");
    
            div.classList.add("message");
            div.classList.add(msg.user === user ? "me" : "other");
    
            div.innerHTML = `
                <strong>${msg.user}</strong><br>
                ${msg.text}
            `;
    
            chatBox.appendChild(div);
        });
    
        chatBox.scrollTop = chatBox.scrollHeight;
    });
    
    document.getElementById("roomName").innerText = room;
    ```
    
    }
    // 🔥 IMPORT MODERNO (OBRIGATÓRIO)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, query, where, orderBy, onSnapshot } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔑 SUA CONFIG AQUI
const firebaseConfig = {
apiKey: "XXXX",
authDomain: "XXXX",
projectId: "XXXX"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ===== VARIÁVEIS =====
let user = "";
let room = "geral";
let isPrivate = false;

// ===== LOGIN =====
window.login = function () {
user = document.getElementById("username").value;

if (!user.trim()) {
    alert("Digite seu nome");
    return;
}

document.getElementById("loginScreen").style.display = "none";
document.getElementById("chatScreen").style.display = "flex";

loadMessages();

};

// ===== TROCAR SALA =====
window.setRoom = function (r) {
room = r;
isPrivate = false;

document.getElementById("chatBox").innerHTML = "";

loadMessages();

};

// ===== CHAT PRIVADO =====
window.startChat = function () {
const otherUser = document.getElementById("newUser").value;

if (!otherUser) return;

isPrivate = true;
room = [user, otherUser].sort().join("_");

addUserToList(otherUser);
loadMessages();

};

// ===== LISTA =====
function addUserToList(name) {
const list = document.getElementById("userList");

const btn = document.createElement("button");
btn.textContent = name;

btn.onclick = () => {
    isPrivate = true;
    room = [user, name].sort().join("_");
    loadMessages();
};

list.appendChild(btn);

}

// ===== ENVIAR =====
window.sendMessage = async function () {
const input = document.getElementById("messageInput");

if (!input.value.trim()) return;

await addDoc(collection(db, "messages"), {
    text: input.value,
    user: user,
    room: room,
    private: isPrivate,
    time: Date.now()
});

input.value = "";

};

// ===== CARREGAR =====
function loadMessages() {
const q = query(
collection(db, "messages"),
where("room", "==", room),
orderBy("time")
);

onSnapshot(q, snapshot => {
    const chatBox = document.getElementById("chatBox");
    chatBox.innerHTML = "";

    snapshot.forEach(doc => {
        const msg = doc.data();

        const div = document.createElement("div");

        div.classList.add("message");
        div.classList.add(msg.user === user ? "me" : "other");

        div.innerHTML = `
            <strong>${msg.user}</strong><br>
            ${msg.text}
        `;

        chatBox.appendChild(div);
    });

    chatBox.scrollTop = chatBox.scrollHeight;
});

document.getElementById("roomName").innerText = room;

}