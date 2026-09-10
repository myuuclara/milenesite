(function () {
  const phoneNumber = "5535999904230";
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navPanel = document.querySelector("[data-nav-panel]");
  const yearSlot = document.querySelector("[data-year]");
  const whatsappForm = document.querySelector("[data-whatsapp-form]");
  const courseForm = document.querySelector("[data-course-form]");
  const courseStatus = document.querySelector("[data-course-status]");
  const courseStorageKey = "milene-course-inscricoes";

  if (window.lucide) {
    window.lucide.createIcons();
  }

  if (yearSlot) {
    yearSlot.textContent = new Date().getFullYear();
  }

  function closeMenu() {
    if (!navToggle || !navPanel) return;
    navToggle.setAttribute("aria-expanded", "false");
    navPanel.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  if (navToggle && navPanel) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navPanel.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("nav-open", !isOpen);
    });

    navPanel.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  function readCourseInscricoes() {
    try {
      const data = JSON.parse(localStorage.getItem(courseStorageKey) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  }

  function saveCourseInscricoes(data) {
    localStorage.setItem(courseStorageKey, JSON.stringify(data));
  }

  if (courseForm) {
    courseForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const formData = new FormData(courseForm);
      const nome = String(formData.get("nome") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const telefone = String(formData.get("telefone") || "").trim();

      if (!nome || !email || !telefone) {
        if (courseStatus) {
          courseStatus.textContent = "Preencha nome, e-mail e WhatsApp.";
        }
        return;
      }

      const inscricoes = readCourseInscricoes();
      const inscricao = {
        nome,
        email,
        telefone,
        curso: "Curso de leitura e escrita",
        data: new Date().toISOString()
      };

      inscricoes.push(inscricao);
      saveCourseInscricoes(inscricoes);

      if (courseStatus) {
        courseStatus.textContent = `Inscrição registrada para ${nome}.`;
      }

      const lines = [
        "Olá, Milene! Quero confirmar a inscrição no curso.",
        "",
        `Nome: ${nome}`,
        `E-mail: ${email}`,
        `Curso: Curso de leitura e escrita`,
        `WhatsApp: ${telefone}`
      ];

      const url = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${encodeURIComponent(lines.join("\n"))}&type=phone_number&app_absent=0&utm_source=ig`;
      window.open(url, "_blank", "noopener");

      courseForm.reset();
    });
  }

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const formData = new FormData(whatsappForm);
      const responsavel = String(formData.get("responsavel") || "").trim();
      const crianca = String(formData.get("crianca") || "").trim();
      const dificuldade = String(formData.get("dificuldade") || "").trim();
      const mensagem = String(formData.get("mensagem") || "").trim();

      const lines = [
        "Olá, Milene! Vim pelo site e gostaria de agendar uma conversa.",
        "",
        `Responsável: ${responsavel}`,
        `Criança/idade: ${crianca}`,
        `Principal dificuldade: ${dificuldade}`,
        mensagem ? `Mensagem: ${mensagem}` : ""
      ].filter(Boolean);

      const url = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${encodeURIComponent(lines.join("\n"))}&type=phone_number&app_absent=0&utm_source=ig`;
      window.open(url, "_blank", "noopener");
    });
  }
})();
