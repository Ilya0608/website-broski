  // Мобильное меню
  const burger = document.getElementById('burger');
  const nav = document.getElementById('mainNav');

  // Следим за мобильной шириной, чтобы синхронизировать состояние меню
  const mobileQuery = window.matchMedia('(max-width: 720px)');

  function syncMenuState() {
    const isMobile = mobileQuery.matches;
    const isOpen = nav.classList.contains('open');

    // Закрытое мобильное меню скрываем от скринридеров
    // (визуально и из фокуса его исключает CSS через visibility)
    nav.setAttribute('aria-hidden', String(isMobile && !isOpen));

    // На десктопе меню видно всегда — сбрасываем «открытое» состояние
    if (!isMobile && isOpen) {
      nav.classList.remove('open');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Открыть меню');
    }
  }

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    syncMenuState();
  });

  // Закрывать меню при клике по ссылке
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Открыть меню');
      syncMenuState();
    });
  });

  // Инициализация и реакция на изменение ширины окна
  syncMenuState();
  mobileQuery.addEventListener('change', syncMenuState);

  // Форма обратной связи: простая валидация
  const form = document.getElementById('contactForm');

  if (form) {
    const emailInput = document.getElementById('email');

    const fields = [
      {
        input: document.getElementById('name'),
        error: document.getElementById('nameError'),
        empty: 'Напишите, как вас зовут.'
      },
      {
        input: emailInput,
        error: document.getElementById('emailError'),
        empty: 'Укажите email, чтобы мы могли ответить.'
      },
      {
        input: document.getElementById('message'),
        error: document.getElementById('messageError'),
        empty: 'Добавьте пару слов о вашем вопросе.'
      }
    ];

    const status = document.getElementById('formStatus');

    function setError(field, text) {
      field.error.textContent = text;
      field.input.classList.toggle('is-invalid', Boolean(text));
      field.input.setAttribute('aria-invalid', text ? 'true' : 'false');
    }

    function validate() {
      let valid = true;

      fields.forEach(field => {
        const value = field.input.value.trim();

        if (!value) {
          setError(field, field.empty);
          valid = false;
          return;
        }

        // Проверка email: в адресе должна быть собака @
        if (field.input === emailInput && !value.includes('@')) {
          setError(field, 'Похоже, в адресе нет символа @.');
          valid = false;
          return;
        }

        setError(field, '');
      });

      return valid;
    }

    // Прячем ошибку, как только человек начал печатать
    fields.forEach(field => {
      field.input.addEventListener('input', () => {
        if (field.input.classList.contains('is-invalid')) {
          setError(field, '');
        }
      });
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      status.textContent = '';
      status.classList.remove('is-success', 'is-error');

      if (!validate()) {
        status.textContent = 'Проверьте поля выше.';
        status.classList.add('is-error');
        return;
      }

      // Заглушка: реальная отправка пока не подключена
      form.reset();
      status.textContent = 'Спасибо! Сообщение улетело, ответим в ближайшее время.';
      status.classList.add('is-success');
    });
  }
