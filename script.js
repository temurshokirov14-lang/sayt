// LOAD DATA
document.addEventListener("DOMContentLoaded", () => {
  siteTitle.textContent = localStorage.title || siteTitle.textContent;
  siteDesc.textContent = localStorage.desc || siteDesc.textContent;
  portfolioText.textContent = localStorage.portfolio || portfolioText.textContent;
  profileImg.src = localStorage.img || profileImg.src;

  let news = JSON.parse(localStorage.news || "[]");
  newsList.innerHTML = news.map(n => `<p>📰 ${n}</p>`).join("");
});

// DARK MODE
function toggleDark() {
  document.body.classList.toggle("dark");
}

// COLOR
let colors = ["#2196f3","#4caf50","#ff5722","#9c27b0"];
let i=0;
function changeColor() {
  i=(i+1)%colors.length;
  header.style.background=colors[i];
}

// ADMIN
function saveText() {
  localStorage.title = titleInput.value;
  localStorage.desc = descInput.value;
  localStorage.portfolio = portfolioInput.value;
  alert("Saqlanib bo‘ldi");
}

function addNews() {
  let news = JSON.parse(localStorage.news || "[]");
  news.push(newsInput.value);
  localStorage.news = JSON.stringify(news);
  alert("Yangilik qo‘shildi");
}

function saveImage() {
  localStorage.img = imgInput.value;
  alert("Rasm saqlandi");
}

navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => {
  video.srcObject = stream;
});

function takePhoto() {
  const canvas = document.getElementById("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);
}

app.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(401).send("Xato");

  const ok = await bcrypt.compare(req.body.password, user.password);
  if (!ok) return res.status(401).send("Xato");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
});

const NewsSchema = new mongoose.Schema({
  title: String,
  text: String,
  image: String,
  date: Date
});

app.post("/news", authMiddleware, async (req,res)=>{
  const news = new News(req.body);
  await news.save();
  res.send("OK");
});

const response = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "Biznes uchun yangilik yoz" }]
});
