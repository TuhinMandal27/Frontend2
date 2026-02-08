document.getElementById("ask").onclick = async () => {
  const q = question.value;

  const res = await fetch("http://127.0.0.1:5000/api/sms-ai", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ question: q })
  });

  reply.textContent = (await res.json()).reply;
};

fetch("http://127.0.0.1:5000/api/sms", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({ phone })
});
