"use strict";
const byId = id => document.getElementById(id);
const token = sessionStorage.getItem("token");

function logout() {
  sessionStorage.removeItem("token");
  location.replace("index.html");
}
byId("logout").onclick = logout;

async function request(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { ...options.headers, Authorization: "Bearer " + token },
    cache: "no-store"
  });
  if (response.status === 401) logout();
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(typeof data.detail === "string" ? data.detail : "Check your input and try again.");
  }
  return response;
}

async function start() {
  if (!token) return logout();
  try {
    const user = await (await request("/profile")).json();
    byId("welcome").textContent = "Welcome, " + user.full_name;
    byId("notice").textContent = "Use fictional data only. Groq processes questions and document excerpts. Verify AI responses independently.";
    document.querySelector("main").hidden = false;
  } catch (error) {
    byId("notice").textContent = "Cannot load your profile. Refresh to retry.";
  }
}
start();
window.addEventListener("pageshow", event => {
  if (event.persisted) location.reload();
});

function append(parent, tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

const messages = byId("messages");
byId("clear").onclick = () => messages.replaceChildren();
byId("chat").onsubmit = async event => {
  event.preventDefault();
  const question = byId("question");
  const message = question.value.trim();
  if (!message) return;
  const send = event.currentTarget.querySelector("button");
  send.disabled = true;
  append(messages, "strong", message);
  question.value = "";
  const reply = append(messages, "p", "Waiting for a reply…");
  messages.scrollTop = messages.scrollHeight;
  try {
    const response = await request("/chat", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ message })
    });
    reply.textContent = (await response.json()).response;
  } catch (error) {
    reply.textContent = error.message;
    if (!question.value) question.value = message;
  } finally {
    send.disabled = false;
    messages.scrollTop = messages.scrollHeight;
  }
};

const pdf = byId("pdf");
const result = byId("result");
let documentId;
pdf.onchange = () => {
  documentId = null;
  result.replaceChildren();
};

async function review(download) {
  const file = pdf.files[0];
  if (!file || file.size > 5 * 1024 * 1024) {
    result.textContent = "Choose a PDF up to 5 MiB first.";
    return;
  }
  const controls = [pdf, byId("analyze"), byId("download")];
  controls.forEach(control => control.disabled = true);
  result.textContent = "Processing your document…";
  try {
    if (!documentId) {
      const body = new FormData();
      body.append("file", file);
      const upload = await request("/upload", {method: "POST", body});
      documentId = (await upload.json()).filename;
    }
    const path = download ? "/generate-report" : "/analyze";
    const response = await request(path + "?filename=" + encodeURIComponent(documentId), {method: "POST"});
    if (download) {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(await response.blob());
      link.download = "analysis.pdf";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      result.textContent = "Report download requested.";
    } else {
      const {analysis} = await response.json();
      result.replaceChildren();
      append(result, "h3", analysis.document_type);
      append(result, "p", analysis.summary);
      for (const key of ["important_details", "risks", "recommendations"]) {
        if (!analysis[key].length) continue;
        append(result, "strong", key.replace("_", " "));
        const list = append(result, "ul", "");
        for (const item of analysis[key]) append(list, "li", item);
      }
    }
  } catch (error) {
    documentId = null;
    result.textContent = error.message;
  } finally {
    controls.forEach(control => control.disabled = false);
  }
}
byId("analyze").onclick = () => review(false);
byId("download").onclick = () => review(true);
