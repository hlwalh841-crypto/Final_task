<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>صفحة البحث - Final Task</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
<h1>منصات التواصل الاجتماعي</h1>
<p>بحث حول تأثير المنصات الرقمية</p>
</header>
<main>
<section class="card">
<h2>نبذة عن المنصات</h2>
<p>تُعد منصات التواصل مثل فيسبوك، انستجرام، تويتر، ولينكد إن أدوات أساسية للتواصل.</p>
<img src="platforms.jpg" alt="platforms" class="platform-img">
</section>
<section class="card">
<h2>التفاعل</h2>
<div class="buttons">
<button id="welcomeBtn">اضغط للترحيب 👋</button>
<button id="colorBtn">غيّر لون الخلفية 🎨</button>
<button id="toggleBtn">إظهار / إخفاء الفقرة 👁️</button>
</div>
<p id="message" class="hidden"></p>
<p id="extraText">هذا النص يمكن إخفاؤه وإظهاره بزر التفاعل.</p>
</section>
</main>
<footer><p>تطبيقات الإنترنت - 2026</p></footer>
<script src="script.js"></script>
</body>
</html>

:root { --primary:#1a237e; --secondary:#3949ab; --bg:#f5f7ff; --card-bg:#fff; }
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family: 'Segoe UI', sans-serif; background:var(--bg); line-height:1.8; transition:0.4s; }
header { background: linear-gradient(135deg, #1a237e, #3949ab); color:white; padding:40px; text-align:center; }
.card { background:white; padding:25px; border-radius:15px; margin:25px auto; max-width:900px; box-shadow:0 6px 15px rgba(0,0,0,0.08); }
.card h2 { color:#1a237e; border-right:5px solid #3949ab; padding-right:12px; margin-bottom:15px; }
.platform-img { width:100%; max-width:500px; display:block; margin:20px auto; border-radius:12px; }
button { background:#3949ab; color:white; border:none; padding:12px 20px; border-radius:8px; cursor:pointer; margin:5px; }
button:hover { background:#1a237e; }
#message { background:#e8eaf6; padding:12px; border-radius:8px; text-align:center; margin-top:15px; }
.hidden { display:none; }
.dark-bg { background-color:#e0e7ff !important; document.getElementById('welcomeBtn').addEventListener('click', function() {
  const msg = document.getElementById('message');
  msg.textContent = 'أهلاً وسهلاً بك في صفحة البحث الخاصة بي! نورت الموقع 🌟';
  msg.classList.remove('hidden');
  alert('مرحباً بك! شكراً لزيارتك للصفحة');
});
document.getElementById('colorBtn').addEventListener('click', function() {
  document.body.classList.toggle('dark-bg');
});
document.getElementById('toggleBtn').addEventListener('click', function() {
  const extra = document.getElementById('extraText');
  extra.style.display = extra.style.display === 'none' ? 'block' : 'none';
});

