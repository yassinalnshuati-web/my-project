
// Event filtering on events page
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const dateFilter = document.getElementById("dateFilter");
  const resetFilters = document.getElementById("resetFilters");
  const cards = document.querySelectorAll(".event-card-wrapper");
  const noResults = document.getElementById("noResults");

  function filterEvents() {
    if (!cards.length) return;

    const searchValue = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const categoryValue = categoryFilter ? categoryFilter.value : "all";
    const dateValue = dateFilter ? dateFilter.value : "";
    let visibleCount = 0;

    cards.forEach(function (card) {
      const text = card.innerText.toLowerCase();
      const category = card.dataset.category;
      const date = card.dataset.date;

      const matchesSearch = text.includes(searchValue);
      const matchesCategory = categoryValue === "all" || category === categoryValue;
      const matchesDate = dateValue === "" || date === dateValue;

      if (matchesSearch && matchesCategory && matchesDate) {
        card.classList.remove("d-none");
        visibleCount++;
      } else {
        card.classList.add("d-none");
      }
    });

    if (noResults) {
      noResults.classList.toggle("d-none", visibleCount !== 0);
    }
  }

  if (searchInput) searchInput.addEventListener("input", filterEvents);
  if (categoryFilter) categoryFilter.addEventListener("change", filterEvents);
  if (dateFilter) dateFilter.addEventListener("change", filterEvents);

  if (resetFilters) {
    resetFilters.addEventListener("click", function () {
      searchInput.value = "";
      categoryFilter.value = "all";
      dateFilter.value = "";
      filterEvents();
    });
  }

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        showAlert("يرجى تعبئة جميع الحقول المطلوبة.", "danger");
        return;
      }

      if (!emailPattern.test(email)) {
        showAlert("يرجى إدخال بريد إلكتروني صحيح.", "danger");
        return;
      }

      showAlert("تم إرسال الرسالة بنجاح. شكرًا لتواصلك معنا.", "success");
      contactForm.reset();
    });
  }

  function showAlert(message, type) {
    if (!formAlert) return;
    formAlert.className = "alert alert-" + type;
    formAlert.textContent = message;
    formAlert.classList.remove("d-none");
  }

  // Event detail page data binding
  if (typeof EVENTS_DATA !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const eventId = params.get("event") || "culture";
    const selected = EVENTS_DATA.find(function (item) {
      return item.id === eventId;
    }) || EVENTS_DATA[0];

    const fields = {
      detailTitle: selected.title,
      detailName: selected.title,
      detailCategory: selected.category,
      detailDate: selected.date,
      detailPlace: selected.place,
      detailDescription: selected.desc
    };

    Object.keys(fields).forEach(function (id) {
      const element = document.getElementById(id);
      if (element) element.textContent = fields[id];
    });

    const image = document.getElementById("detailImage");
    if (image) {
      image.src = selected.img;
      image.alt = selected.title;
    }

    const detailAlert = document.getElementById("detailAlert");
    const calendarBtn = document.getElementById("calendarBtn");
    const shareBtn = document.getElementById("shareBtn");

    if (calendarBtn) {
      calendarBtn.addEventListener("click", function () {
        detailAlert.textContent = "تمت إضافة الفعالية للتقويم بشكل تجريبي.";
        detailAlert.classList.remove("d-none");
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        navigator.clipboard?.writeText(window.location.href);
        detailAlert.textContent = "تم نسخ رابط الفعالية للمشاركة.";
        detailAlert.classList.remove("d-none");
      });
    }
  }
});
