function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username !== "" && password !== "") {

    document
      .getElementById("loginPage")
      .classList.add("hidden");

    document
      .getElementById("chatPage")
      .classList.remove("hidden");

  } else {
    alert("Please enter username and password.");
  }
}

function sendMessage() {

  let input = document.getElementById("message");
  let chatBox = document.getElementById("chatBox");

  let userText = input.value;

  if (userText === "") {
    return;
  }

  chatBox.innerHTML +=
    `<div class="user-message">
            ${userText}
        </div>`;

  let botReply = getBotReply(userText);

  setTimeout(() => {

    chatBox.innerHTML +=
      `<div class="bot-message">
                ${botReply}
            </div>`;

    chatBox.scrollTop = chatBox.scrollHeight;

  }, 500);

  input.value = "";
}

function getBotReply(message) {

  message = message.toLowerCase();

  if (message.includes("gst")) {
    return "GST information will be shown here.";
  }

  if (message.includes("tax")) {
    return "Tax calculation module will be added.";
  }

  if (message.includes("report")) {
    return "Report generation is available.";
  }

  return "Sorry, I did not understand your question.";
}

function uploadFile() {

  let file = document.getElementById("fileUpload").files[0];

  if (file) {
    alert("File uploaded: " + file.name);
  } else {
    alert("Please select a file.");
  }
}

function generateReport() {

  alert("Report generated successfully.");
}