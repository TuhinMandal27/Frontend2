document.getElementById("predict").onclick = async () => {
  const file = document.getElementById("image").files[0];
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch("http://127.0.0.1:5000/api/disease", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  document.getElementById("result").textContent = data.prediction;
};

const formData = new FormData();
formData.append("image", file);

fetch("http://127.0.0.1:5000/api/disease", {
  method: "POST",
  body: formData
})
.then(res => res.json())
.then(data => {
  result.innerText = `${data.disease} (${data.confidence}%)`;
});
