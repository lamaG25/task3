const socket = io();

const editor = document.getElementById("editor");

// Send changes to server
editor.addEventListener("input", () => {
  socket.emit("text-change", editor.value);
});

// Load existing text
socket.on("load-text", (data) => {
  editor.value = data;
});

// Receive updates from others
socket.on("update-text", (data) => {
  editor.value = data;
});