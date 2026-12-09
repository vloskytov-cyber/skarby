
document.addEventListener("DOMContentLoaded", () => {

  // МОБІЛЬНЕ МЕНЮ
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

  // ІНФОРМАЦІЯ ПРО ПРОМЕНІ ТА КЕРІВНИКІВ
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
      ],
      leaders: [
        {
          name: "Тякова Устінья Євгенівна",
          phone: "+380 63 630 37 57",
          telegram: "@ustishnaa",
          photo: "images/sport-leader.webp"
        }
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
      ],
      leaders: [
        {
          name: "Лоскутов Вадим Русланович",
          role: "Голова променю",
          phone: "+380 50 744 31 52",
          telegram: "@Vaixksks",
          photo: "images/discipline-leader.webp"
        }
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
      ],
      leaders: [
        {
          name: "Гребенюк Ніколь Олександрівна",
          phone: "+380 66 351 50 98",
          telegram: "@g_nikol_33",
          photo: "images/ecology-leader.webp"
        }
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
      ],
      leaders: [
        {
          name: "Шуліко Софія Юріївна",
          phone: "+380 68 900 11 35",
          photo: "images/culture-sofia.webp"
        },
        {
          name: "Сич Вікторія Олександрівна",
          role: "2-га голова культурно-масового променя",
          phone: "+380 98 050 92 52",
          telegram: "@SvikysikS",
          photo: "images/culture-viktoria.webp"
        }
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
      ],
      leaders: []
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
      ],
      leaders: [
        {
          name: "Мазур Кіра Євгенівна",
          phone: "+380 99 952 49 60",
          telegram: "@Kira203_k",
          photo: "images/patriot-leader.webp"
        }
      ]
    }
  };

  // ВІКНО ПРОМЕНІВ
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
    const leadersContainer = document.createElement("div");
    leadersContainer.id = "modalLeaders";
    leadersContainer.className = "modal-leaders";

    modalCloseButton.before(leadersContainer);

    document.querySelectorAll(".ray-card").forEach(card => {
      card.addEventListener("click", () => {
        const ray = rayInformation[card.dataset.ray];
        if (!ray) return;

        modalIcon.textContent = ray.icon;
        modalTitle.textContent = ray.title;
        modalDescription.textContent = ray.description;

        modalTasks.replaceChildren();
        modalEvents.replaceChildren();
        leadersContainer.replaceChildren();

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

        // КЕРІВНИКИ ПРОМЕНЮ
        const leadersHeading = document.createElement("h3");
        leadersHeading.textContent = ray.leaders.length > 1
          ? "Керівники променю"
          : "Керівник променю";

        leadersContainer.appendChild(leadersHeading);

        if (ray.leaders.length === 0) {
          const empty = document.createElement("p");
          empty.className = "no-leader";
          empty.textContent = "Керівника поки не визначено 💛";
          leadersContainer.appendChild(empty);
        }

        ray.leaders.forEach(leader => {
          const profile = document.createElement("div");
          profile.className = "leader-profile";

          const photo = document.createElement("img");
          photo.className = "leader-photo";
          photo.src = leader.photo;
          photo.alt = leader.name;
          photo.loading = "lazy";

          photo.onerror = () => {
            photo.style.display = "none";
          };

          const details = document.createElement("div");
          details.className = "leader-details";

          const name = document.createElement("h4");
          name.textContent = leader.name;
          details.appendChild(name);

          if (leader.role) {
            const role = document.createElement("p");
            role.className = "leader-role";
            role.textContent = leader.role;
            details.appendChild(role);
          }

          const phone = document.createElement("a");
          phone.href = "tel:" + leader.phone.replace(/\s/g, "");
          phone.textContent = "📞 " + leader.phone;
          details.appendChild(phone);

          if (leader.telegram) {
            const telegram = document.createElement("a");
            telegram.href = "https://t.me/" + leader.telegram.replace("@", "");
            telegram.target = "_blank";
            telegram.rel = "noopener";
            telegram.textContent = "✈️ Telegram: " + leader.telegram;
            details.appendChild(telegram);
          }

          profile.append(photo, details);
          leadersContainer.appendChild(profile);
        });

        // КНОПКА ПЛАНУ РОБОТИ
        const planButton = document.createElement("a");
        planButton.className = "btn btn-primary leader-plan";
        planButton.textContent = "📋 План роботи";

        const planLinks = {
          sport: "",
          discipline: "",
          ecology: "",
          culture: "",
          volunteer: "",
          patriot: ""
        };

        if (planLinks[card.dataset.ray]) {
          planButton.href = planLinks[card.dataset.ray];
          planButton.target = "_blank";
          planButton.rel = "noopener";
        } else {
          planButton.href = "#";
          planButton.classList.add("plan-disabled");
          planButton.textContent = "📋 План роботи — незабаром";
          planButton.addEventListener("click", event => event.preventDefault());
        }

        leadersContainer.appendChild(planButton);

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
      if (event.target === modal) hideModal();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("active")) {
        hideModal();
      }
    });
  }

  // ФОТОГАЛЕРЕЯ
  const gallery = document.getElementById("galleryGrid");
  const galleryControls = document.getElementById("galleryControls");
  const galleryMore = document.getElementById("galleryMore");
  const galleryCount = document.getElementById("galleryCount");

  const lightbox = document.getElementById("photoLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let allPhotos = [];
  let visiblePhotos = 3;
  let currentPhoto = 0;

  async function loadGallery() {
    if (!gallery) return;

    try {
      const response = await fetch(
        "https://api.github.com/repos/vloskytov-cyber/skarby/contents/images"
      );

      if (!response.ok) {
        throw new Error("Не вдалося завантажити фотографії");
      }

      const files = await response.json();

      allPhotos = files
        .filter(file =>
          file.type === "file" &&
          /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)
        )
        .sort((a, b) => a.name.localeCompare(b.name, "uk"));

      gallery.innerHTML = "";

      if (allPhotos.length === 0) {
        gallery.innerHTML = `
          <div class="gallery-placeholder">
            <span>📷</span>
            <p>Фотографії скоро з'являться!</p>
          </div>`;

        if (galleryControls) galleryControls.hidden = true;
        return;
      }

      visiblePhotos = 3;
      renderGallery();

    } catch (error) {
      gallery.innerHTML = `
        <div class="gallery-placeholder">
          <span>📸</span>
          <p>Не вдалося завантажити фотографії. Спробуйте пізніше.</p>
        </div>`;

      if (galleryControls) galleryControls.hidden = true;
      console.error(error);
    }
  }

  function renderGallery() {
    gallery.innerHTML = "";

    allPhotos.slice(0, visiblePhotos).forEach((photo, index) => {
      const card = document.createElement("button");
      card.className = "gallery-photo";
      card.type = "button";
      card.setAttribute("aria-label", `Відкрити фотографію ${index + 1}`);

      const img = document.createElement("img");
      img.src = photo.download_url;
      img.alt = `Фотографія СКАРБІВ ${index + 1}`;
      img.loading = "lazy";

      card.appendChild(img);
      card.addEventListener("click", () => openPhoto(index));
      gallery.appendChild(card);
    });

    if (galleryControls) galleryControls.hidden = false;
    if (galleryMore) galleryMore.hidden = visiblePhotos >= allPhotos.length;

    if (galleryCount) {
      galleryCount.textContent =
        `Показано ${Math.min(visiblePhotos, allPhotos.length)} із ${allPhotos.length} фотографій`;
    }
  }

  if (galleryMore) {
    galleryMore.addEventListener("click", () => {
      visiblePhotos += 3;
      renderGallery();
    });
  }

  function openPhoto(index) {
    if (!allPhotos.length || !lightbox) return;

    currentPhoto = index;
    updateLightbox();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (lightboxClose) lightboxClose.focus();
  }

  function updateLightbox() {
    const photo = allPhotos[currentPhoto];

    lightboxImage.src = photo.download_url;
    lightboxImage.alt = `Фотографія СКАРБІВ ${currentPhoto + 1}`;
    lightboxCounter.textContent = `${currentPhoto + 1} / ${allPhotos.length}`;
  }

  function nextPhoto() {
    if (!allPhotos.length) return;

    currentPhoto = (currentPhoto + 1) % allPhotos.length;
    updateLightbox();
  }

  function prevPhoto() {
    if (!allPhotos.length) return;

    currentPhoto = (currentPhoto - 1 + allPhotos.length) % allPhotos.length;
    updateLightbox();
  }

  function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxImage.src = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener("click", nextPhoto);
  if (lightboxPrev) lightboxPrev.addEventListener("click", prevPhoto);

  if (lightbox) {
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", event => {
    if (!lightbox || !lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextPhoto();
    if (event.key === "ArrowLeft") prevPhoto();
  });

  loadGallery();

  console.log("Сайт СКАРБИ успішно завантажено!");
});
