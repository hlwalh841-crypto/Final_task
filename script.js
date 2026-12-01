document.getElementById('welcomeBtn').addEventListener('click', function() {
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
