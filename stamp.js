const stampItems = document.querySelectorAll(".stamp-item");
const addStampBtn = document.getElementById("addStamp");
const statusText = document.getElementById("stampStatus");
const userPhoneText = document.getElementById("userPhone");

// ดึงเบอร์มือถือ
const phone = localStorage.getItem("currentPhone");

// ❌ ถ้าไม่มีเบอร์ → กลับหน้า login
if (!phone) {
  window.location.href = "login.html";
}

userPhoneText.textContent = `เบอร์มือถือ: ${phone}`;

let stamps = Number(localStorage.getItem(phone)) || 0;

renderStamps();
updateStatus();

addStampBtn.addEventListener("click", () => {
  if (stamps < 10) {
    stamps++;
    localStorage.setItem(phone, stamps);
    renderStamps();
    updateStatus();
  }

  if (stamps === 10) {
    alert("🎉 ครบ 10 แสตมป์ รับฟรี 1 แก้ว!");
  }
});

function renderStamps() {
  stampItems.forEach((item, index) => {
    item.classList.toggle("active", index < stamps);
  });
}

function updateStatus() {
  statusText.textContent = `คุณสะสมไปแล้ว ${stamps} / 10 แสตมป์`;
}
