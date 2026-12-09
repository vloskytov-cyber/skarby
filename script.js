
document.addEventListener("DOMContentLoaded", () => {

  // Мобільне меню
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Інформація про шість променів
  const rayInformation = {
    sport: {
      icon: "⚽",
      title: "Спортивний промінь",
      description: "Напрям, який популяризує спорт, рухову активність, командний дух і здоровий спосіб життя серед учнів.",
      tasks: [
        "Організація спортивних змагань та естафет",
        "Популяризація активного способу життя",
        "Підтримка спортивних ініціатив учнів",
        "Залучення учнів до рухливих перерв"
      ],
      events: [
        "Спортивні турніри між класами",
        "Веселі старти та естафети",
        "День активності",
        "Шкільні челенджі"
      ]
    },

    discipline: {
      icon: "⭐",
      title: "Промінь дисципліни і порядку",
      description: "Напрям, який допомагає створювати комфортне, безпечне та дружнє середовище в ліцеї.",
      tasks: [
        "Заохочення до відповідальності та взаємоповаги",
        "Підтримка чистоти й порядку в ліцеї",
        "Нагадування про правила поведінки",
        "Створення комфортного простору для всіх"
      ],
      events: [
        "Акція «Чистий клас»",
        "Тиждень ввічливості",
        "Ініціатива «День без запізнень»",
        "Інформаційні нагадування"
      ]
    },

    ecology: {
      icon: "🌱",
      title: "Екологічний промінь",
      description: "Напрям, присвячений турботі про природу, екологічній свідомості та відповідальному ставленню до довкілля.",
      tasks: [
        "Формування екологічних звичок",
        "Поширення ідей сортування відходів",
        "Турбота про зелені зони",
        "Залучення учнів до екологічних ініціатив"
      ],
      events: [
        "День без пластику",
        "Екологічні акції",
        "Збір макулатури",
        "Озеленення шкільного простору"
      ]
    },

    culture: {
      icon: "🎭",
      title: "Культурно-масовий промінь",
      description: "Напрям, який робить шкільне життя яскравішим через творчість, свята, конкурси та цікаві події.",
      tasks: [
        "Організація свят і тематичних днів",
        "Підтримка творчих здібностей учнів",
        "Створення нових шкільних традицій",
        "Залучення учнів до культурного життя"
      ],
      events: [
        "Тематичні дні в ліцеї",
        "Концерти та творчі вечори",
        "Фотоконкурси",
        "Святкові флешмоби"
      ]
    },

    volunteer: {
      icon: "💛",
      title: "Волонтерський промінь",
      description: "Напрям, який об'єднує небайдужих учнів навколо допомоги людям, тваринам та громаді.",
      tasks: [
        "Організація благодійних ініціатив",
        "Підтримка тих, хто потребує допомоги",
        "Розвиток культури взаємодопомоги",
        "Залучення учнів до добрих справ"
      ],
      events: [
        "Благодійні збори",
        "Акції допомоги тваринам",
        "Збір необхідних речей",
        "Тиждень добрих справ"
      ]
    },

    patriot: {
      icon: "🇺🇦",
      title: "Патріотично-державний промінь",
      description: "Напрям, який виховує повагу до України, її історії, культури, державних символів і традицій.",
      tasks: [
        "Популяризація української культури",
        "Вивчення історії та традицій України",
        "Повага до державних символів",
        "Підтримка патріотичних ініціатив"
      ],
      events: [
        "День української вишиванки",
        "Вікторини про Україну",
        "Тематичні виставки",
        "Заходи до державних свят"
      ]
    }
  };

  // Елементи вікна променів
  const modal = document.getElementById("rayModal");
  const modalIcon = document.getElementById("modalIcon");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalTasks = document.getElementById("modalTasks");
  const modalEvents = document.getElementById("modalEvents");
  const closeModal = document.getElementById("closeModal");
  const modalCloseButton = document.getElementById("modalCloseButton");

  if (
    modal && modalIcon && modalTitle && modalDescription &&
    modalTasks && modalEvents && closeModal && modalCloseButton
  ) {
    document.querySelectorAll(".ray-card").forEach(card => {
      card.addEventListener("click", () => {
        const ray = rayInformation[card.dataset.ray];
        if (!ray) return;

        modalIcon.textContent = ray.icon;
        modalTitle.textContent = ray.title;
        modalDescription.textContent = ray.description;

        modalTasks.replaceChildren();
        modalEvents.replaceChildren();

        ray.tasks.forEach(task => {
          const li = document.createElement("li");
          li.textContent = task;
          modalTasks.appendChild(li);
        });

        ray.events.forEach(eventName => {
          const li = document.createElement("li");
          li.textContent = eventName;
          modalEvents.appendChild(li);
        });

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeModal.focus();
      });
    });

    function hideModal() {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    closeModal.addEventListener("click", hideModal);
    modalCloseButton.addEventListener("click", hideModal);

    modal.addEventListener("click", event => {
      if (event.target === modal) {
        hideModal();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("active")) {
        hideModal();
      }
    });
  }

  console.log("Сайт СКАРБИ успішно завантажено!");
});
