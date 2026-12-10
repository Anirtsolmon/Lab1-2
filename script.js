let count = 0;
const countDisplay = document.getElementById('count');

// Тоог нэмэх болон хасах функц
function changeCount(amount) {
  count += amount;
  updateDisplay();
}

// Тоог 0 болгох функц
function resetCount() {
  count = 0;
  updateDisplay();
}

// Дэлгэц дээрх тоо болон өнгийг шинэчлэх
function updateDisplay() {
  countDisplay.textContent = count;
  
  if (count > 0) {
    countDisplay.style.color = '#10b981'; // Нэмэх үед ногоон
  } else if (count < 0) {
    countDisplay.style.color = '#ff4d4f'; // Хасах үед улаан
  } else {
    countDisplay.style.color = '#222';    // 0 үед хар
  }
}
