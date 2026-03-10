// Update navbar time display
function updateTime() {
  const now = new Date();
  const timeStr = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const el = document.getElementById('navTime');
  if (el) el.textContent = timeStr;
}

updateTime();
setInterval(updateTime, 1000);
