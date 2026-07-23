// =============================
// AI CA Assistant Dashboard JS
// =============================


// Welcome Message
window.addEventListener("load", () => {

  console.log("AI CA Assistant Dashboard Loaded");

  scrollToBottom();

});


// =============================
// Sidebar Active Menu
// =============================

const menuItems = document.querySelectorAll(".sidebar nav a");

menuItems.forEach(item => {

  item.addEventListener("click", function (e) {

    e.preventDefault();

    menuItems.forEach(link =>
      link.classList.remove("active")
    );

    this.classList.add("active");

  });

});



// =============================
// Chat Elements
// =============================

const chatMessages = document.querySelector(".chat-messages");

const chatInput = document.querySelector(".chat-input input");

const sendButton = document.querySelector(".chat-input button");

const newChatButton = document.querySelector(".new-chat-btn");



// =============================
// Send Message
// =============================

function sendMessage() {

  const message = chatInput.value.trim();

  if (message === "") return;

  const userMessage = document.createElement("div");

  userMessage.className = "message user";

  userMessage.innerHTML = `

        <div class="bubble">

            ${message}

        </div>

    `;

  chatMessages.appendChild(userMessage);

  chatInput.value = "";

  scrollToBottom();

}



// =============================
// Send Button
// =============================

sendButton.addEventListener("click", sendMessage);



// =============================
// Enter Key
// =============================

chatInput.addEventListener("keypress", function (e) {

  if (e.key === "Enter") {

    e.preventDefault();

    sendMessage();

  }

});



// =============================
// New Chat
// =============================

newChatButton.addEventListener("click", () => {

  if (confirm("Start a new chat?")) {

    chatMessages.innerHTML = `

        <div class="message ai">

            <div class="avatar">🤖</div>

            <div class="bubble">

                Hello 👋

                <br><br>

                I'm your AI CA Assistant.

                <br><br>

                How can I help you today?

            </div>

        </div>

        `;

  }

});



// =============================
// Auto Scroll
// =============================

function scrollToBottom() {

  chatMessages.scrollTop = chatMessages.scrollHeight;

}



// =============================
// Logout
// =============================

const logoutButton = document.querySelector(".logout-btn");

logoutButton.addEventListener("click", () => {

  if (confirm("Are you sure you want to logout?")) {

    window.location.href = "index.html";

  }

});



// =============================
// Live Clock
// =============================

function updateTime() {

  const now = new Date();

  const options = {

    weekday: "long",

    month: "long",

    day: "numeric",

    year: "numeric"

  };

  document.title =
    "AI CA Assistant • " +
    now.toLocaleDateString("en-IN", options);

}

updateTime();

setInterval(updateTime, 60000);

// =============================
// Upload System
// =============================

const uploadArea = document.querySelector(".upload-area");
const browseButton = document.querySelector(".upload-area button");

// Create hidden file input
const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.multiple = true;
fileInput.accept = ".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg";
fileInput.style.display = "none";

document.body.appendChild(fileInput);


// =============================
// Browse Files
// =============================

browseButton.addEventListener("click", () => {
  fileInput.click();
});


// =============================
// Drag & Drop
// =============================

["dragenter", "dragover"].forEach(event => {

  uploadArea.addEventListener(event, e => {

    e.preventDefault();
    uploadArea.classList.add("dragging");

  });

});

["dragleave", "drop"].forEach(event => {

  uploadArea.addEventListener(event, e => {

    e.preventDefault();
    uploadArea.classList.remove("dragging");

  });

});

uploadArea.addEventListener("drop", e => {

  const files = e.dataTransfer.files;

  handleFiles(files);

});


// =============================
// Browse Input
// =============================

fileInput.addEventListener("change", () => {

  handleFiles(fileInput.files);

});


// =============================
// Handle Files
// =============================

function handleFiles(files) {

  if (files.length === 0) return;

  Array.from(files).forEach(file => {

    console.log("Uploading:", file.name);

    simulateUpload(file);

  });

}


// =============================
// Simulate Upload
// =============================

function simulateUpload(file) {

  let progress = 0;

  const uploadInterval = setInterval(() => {

    progress += 10;

    console.log(`${file.name}: ${progress}%`);

    if (progress >= 100) {

      clearInterval(uploadInterval);

      showNotification(`${file.name} uploaded successfully ✅`);

      addUploadedFile(file);

    }

  }, 200);

}



// =============================
// Uploaded File List
// =============================

function addUploadedFile(file) {

  let fileList = document.querySelector(".uploaded-files");

  if (!fileList) {

    fileList = document.createElement("div");

    fileList.className = "uploaded-files";

    fileList.style.marginTop = "20px";

    uploadArea.appendChild(fileList);

  }

  const fileItem = document.createElement("div");

  fileItem.style.display = "flex";
  fileItem.style.justifyContent = "space-between";
  fileItem.style.alignItems = "center";
  fileItem.style.padding = "10px";
  fileItem.style.marginTop = "10px";
  fileItem.style.background = "#f3f4f6";
  fileItem.style.borderRadius = "10px";

  const size = (file.size / 1024).toFixed(1);

  fileItem.innerHTML = `

        <div>

            📄 <strong>${file.name}</strong>

            <br>

            <small>${size} KB</small>

        </div>

        <button class="delete-file">

            ❌

        </button>

    `;

  fileItem.querySelector("button").addEventListener("click", () => {

    fileItem.remove();

    showNotification(`${file.name} removed`);

  });

  fileList.appendChild(fileItem);

}



// =============================
// Notifications
// =============================

function showNotification(message) {

  const notification = document.createElement("div");

  notification.innerText = message;

  notification.style.position = "fixed";
  notification.style.top = "25px";
  notification.style.right = "25px";
  notification.style.background = "#16a34a";
  notification.style.color = "white";
  notification.style.padding = "15px 22px";
  notification.style.borderRadius = "12px";
  notification.style.boxShadow = "0 8px 20px rgba(0,0,0,.2)";
  notification.style.zIndex = "9999";
  notification.style.opacity = "0";
  notification.style.transition = ".3s";

  document.body.appendChild(notification);

  setTimeout(() => {

    notification.style.opacity = "1";

  }, 100);

  setTimeout(() => {

    notification.style.opacity = "0";

    setTimeout(() => {

      notification.remove();

    }, 300);

  }, 3000);

}

// ======================================
// AI CHAT SYSTEM
// ======================================

// Save chat after every update
function saveChat() {

    localStorage.setItem(
        "ai-ca-chat",
        chatMessages.innerHTML
    );

}

// Restore previous chat

function loadChat() {

    const saved = localStorage.getItem("ai-ca-chat");

    if(saved){

        chatMessages.innerHTML = saved;

        scrollToBottom();

    }

}

loadChat();



// ======================================
// Override Send Message
// ======================================

const originalSendMessage = sendMessage;

sendMessage = function(){

    const message = chatInput.value.trim();

    if(message==="") return;

    originalSendMessage();

    saveChat();

    fakeAIResponse(message);

};



// ======================================
// AI Typing Indicator
// ======================================

function showTyping(){

    const typing = document.createElement("div");

    typing.className="message ai typing";

    typing.innerHTML=`

        <div class="avatar">🤖</div>

        <div class="bubble">

            <i>AI is typing...</i>

        </div>

    `;

    chatMessages.appendChild(typing);

    scrollToBottom();

    return typing;

}



// ======================================
// AI Response Generator
// ======================================

function fakeAIResponse(userMessage){

    const typing = showTyping();

    setTimeout(()=>{

        typing.remove();

        const reply = generateReply(userMessage);

        const aiMessage=document.createElement("div");

        aiMessage.className="message ai";

        aiMessage.innerHTML=`

            <div class="avatar">

                🤖

            </div>

            <div class="bubble">

                ${reply}

            </div>

        `;

        chatMessages.appendChild(aiMessage);

        scrollToBottom();

        saveChat();

    },1800);

}



// ======================================
// Smart Replies
// ======================================

function generateReply(text){

    text=text.toLowerCase();

    if(text.includes("gst")){

        return `
        GST (Goods and Services Tax) is an indirect tax in India.

        I can help you with:
        <br><br>
        ✔ GST Registration
        <br>
        ✔ GST Return Filing
        <br>
        ✔ Input Tax Credit
        <br>
        ✔ GST Penalties
        `;
    }

    if(text.includes("itr")){

        return `
        Income Tax Return filing depends on your income source.

        I can guide you through:

        <br><br>

        ✔ ITR-1

        <br>

        ✔ ITR-2

        <br>

        ✔ ITR-3

        <br>

        ✔ Deductions under 80C

        `;
    }

    if(text.includes("audit")){

        return `
        Audit includes examination of financial records.

        I can help with:

        <br><br>

        ✔ Tax Audit

        <br>

        ✔ Internal Audit

        <br>

        ✔ Statutory Audit

        `;
    }

    if(text.includes("hello") ||
       text.includes("hi")){

        return "Hello Sujal 👋<br><br>How can I assist you today?";
    }

    if(text.includes("thanks")){

        return "You're welcome 😊 Happy to help!";
    }

    return `
    I understand your query.

    <br><br>

    Once connected to our FastAPI backend,
    I'll generate intelligent AI responses using
    Gemini/OpenAI instead of predefined replies.
    `;

}



// ======================================
// Clear Chat
// ======================================

function clearChat(){

    if(confirm("Delete entire chat history?")){

        localStorage.removeItem("ai-ca-chat");

        chatMessages.innerHTML=`

        <div class="message ai">

            <div class="avatar">

                🤖

            </div>

            <div class="bubble">

                Hello 👋

                <br><br>

                I'm your AI CA Assistant.

            </div>

        </div>

        `;

    }

}



// ======================================
// Add Clear Chat Button
// ======================================

const clearButton=document.createElement("button");

clearButton.innerText="Clear Chat";

clearButton.style.marginLeft="10px";

clearButton.style.background="#ef4444";

clearButton.style.color="white";

clearButton.style.padding="10px 15px";

clearButton.style.borderRadius="10px";

clearButton.onclick=clearChat;

document.querySelector(".card-header").appendChild(clearButton);



// ======================================
// Suggested Prompts
// ======================================

const suggestions=[

"Explain GST",

"How to file ITR?",

"What is Tax Audit?",

"Sections under 80C"

];

console.log("Suggested Prompts:");

suggestions.forEach(prompt=>{

    console.log(prompt);

});