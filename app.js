const chat = document.querySelector(".support__chat");
const form = document.querySelector(".support__form");
const input = document.querySelector("#message-input");
const quickButtons = document.querySelectorAll(".support__quick-buttons button");

const cannedReplies = [
  "我在这边，已经收到你的问题。",
  "我们正在核实中，请稍等。",
  "可以提供一下订单号吗？",
  "已帮你记录，会尽快反馈结果。",
];

const formatTime = () => new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });

const appendMessage = (text, role) => {
  const message = document.createElement("div");
  message.className = `message message--${role}`;

  const content = document.createElement("p");
  content.textContent = text;

  const meta = document.createElement("span");
  meta.className = "message__meta";
  meta.textContent = `${role === "user" ? "你" : "客服"} · ${formatTime()}`;

  message.append(content, meta);
  chat.append(message);
  chat.scrollTop = chat.scrollHeight;
};

const replyToMessage = (text) => {
  const reply = cannedReplies[Math.floor(Math.random() * cannedReplies.length)];
  setTimeout(() => {
    appendMessage(reply, "agent");
  }, 600);

  if (text.includes("订单") || text.includes("查询")) {
    setTimeout(() => {
      appendMessage("你可以在【我的订单】里查看最新物流状态。", "agent");
    }, 1200);
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  appendMessage(value, "user");
  replyToMessage(value);
  form.reset();
  input.focus();
});

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.dataset.question;
    input.value = question;
    input.focus();
  });
});
