document.getElementById("getAdvice").onclick = async () => {
  const crop = document.getElementById("crop").value;
  const soil = document.getElementById("soil").value;

  const res = await fetch("http://127.0.0.1:5000/api/crop-advisory", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ crop, soil })
  });

  const data = await res.json();
  document.getElementById("output").textContent = data.message;
};

fetch("http://127.0.0.1:5000/api/crop", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({
    soil: soilValue,
    season: seasonValue
  })
})
.then(res => res.json())
.then(data => result.innerText = "Recommended Crop: " + data.crop);