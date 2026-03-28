export const socket = new WebSocket("ws://localhost:5000");

socket.onopen = () => {
  console.log("✅ Connected to server");
};

socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log("📦 Received:", data);
};

socket.onerror = (error) => {
  console.error("❌ Error:", error);
};

socket.onclose = () => {
  console.log("🔌 Disconnected");
};