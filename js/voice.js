fetch("http://127.0.0.1:5000/api/voice", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({ text })
})
.then(res => res.json())
.then(data => response.innerText = data.reply);
