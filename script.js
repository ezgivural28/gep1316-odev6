// Karanlık ve aydınlık mod arasında geçiş yapar ve buton metnini güncel tutar.
function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-mode");
  const themeBtn = document.getElementById("theme-toggle");

  if (themeBtn) {
    themeBtn.textContent = isDark ? "Aydınlık Mod" : "Karanlık Mod";
  }
}

// Form gönderilmeden önce ad ve e-posta alanlarını kontrol edip kullanıcıyı yönlendirir.
function validateForm(event) {
  event.preventDefault();

  const nameInput = document.getElementById("name-input");
  const emailInput = document.getElementById("email-input");
  const feedback = document.getElementById("form-feedback");

  const nameValue = nameInput ? nameInput.value.trim() : "";
  const emailValue = emailInput ? emailInput.value.trim() : "";

  if (!nameValue) {
    feedback.textContent = "Lütfen ad soyad alanını boş bırakmayın.";
    return;
  }

  if (!emailValue || !emailValue.includes("@") || !emailValue.includes(".")) {
    feedback.textContent = "Lütfen 'ad@ornek.com' biçiminde geçerli bir e-posta adresi girin.";
    return;
  }

  feedback.textContent = "Form doğrulandı ve gönderime hazır.";
}

// Girilen görevi güvenli biçimde (textContent ile) yapılacaklar listesine ekler.
function addTodoItem() {
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");

  if (!todoInput || !todoList) {
    return;
  }

  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;
  todoList.appendChild(li);
  todoInput.value = "";
}

const themeBtn = document.getElementById("theme-toggle");
if (themeBtn) {
  themeBtn.addEventListener("click", toggleTheme);
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", validateForm);
}

const todoAddBtn = document.getElementById("todo-add-btn");
if (todoAddBtn) {
  todoAddBtn.addEventListener("click", addTodoItem);
}
