document.addEventListener('DOMContentLoaded', () => {
  // Inject Skip to Main Content Link for Keyboard Accessibility
  const mainEl = document.querySelector('main');
  if (mainEl) {
    if (!mainEl.id) {
      mainEl.id = 'main-content';
    }
    mainEl.setAttribute('tabindex', '-1');

    const skipLink = document.createElement('a');
    skipLink.href = `#${mainEl.id}`;
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-brand-500 focus:text-white focus:font-bold focus:rounded-xl focus:shadow-xl focus:outline-none focus:ring-4 focus:ring-brand-500/50 transition-all';
    document.body.insertBefore(skipLink, document.body.firstChild);
  }

  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  if (navToggle && navMenu) {
    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.add('hidden');
      navMenu.classList.remove('flex');
    };

    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMenu();
      } else {
        navToggle.setAttribute('aria-expanded', 'true');
        navMenu.classList.remove('hidden');
        navMenu.classList.add('flex');
      }
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        navToggle.getAttribute('aria-expanded') === 'true' &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        closeMenu();
      }
    });
  }

  const setActiveNav = () => {
    const current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('header nav a[href$=".html"], nav:not(#mobile-menu) a[href$=".html"], #mobile-menu a[href$=".html"]').forEach((a) => {
      if (a.classList.contains('group')) return;
      if (a.classList.contains('bg-brand-500') || a.classList.contains('bg-brand-900') || a.classList.contains('rounded-full')) return;

      const href = a.getAttribute('href') || '';
      const isActive = href === current;
      if (isActive) {
        a.setAttribute('aria-current', 'page');
        a.classList.remove('text-brand-500', 'text-brand-700', 'font-medium');
        a.classList.add('text-brand-600', 'font-bold');
      } else {
        a.removeAttribute('aria-current');
        a.classList.remove('text-brand-600', 'font-bold');
        if (!a.closest('#mobile-menu')) {
          a.classList.add('font-medium');
        }
      }
    });
  };
  setActiveNav();

  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const prefillService = () => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    const serviceSelect = document.getElementById('service');
    if (service && serviceSelect) {
      serviceSelect.value = service;
    }
  };
  prefillService();

  const mainEl = document.querySelector('main');
  if (mainEl) {
    if (!mainEl.id) {
      mainEl.id = 'main-content';
    }
    mainEl.setAttribute('tabindex', '-1');

    const skipLink = document.createElement('a');
    skipLink.href = `#${mainEl.id}`;
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-600 focus:text-white focus:font-semibold focus:rounded-lg focus:shadow-xl focus:outline-none focus:ring-4 focus:ring-brand-500/50 transition-all';
    document.body.insertBefore(skipLink, document.body.firstChild);
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href')?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus();
      }
    });
  });

  const setError = (fieldId, hasError) => {
    const msg = document.querySelector(`[data-error-for="${fieldId}"]`);
    if (!msg) return;
    msg.classList.toggle('hidden', !hasError);
    const input = document.getElementById(fieldId);
    if (input) {
      input.classList.toggle('border-red-500', hasError);
      input.classList.toggle('ring-red-100', hasError);
      input.classList.toggle('focus:ring-red-500', hasError);
      input.classList.toggle('focus:border-red-500', hasError);
      input.classList.toggle('focus:ring-brand-500', !hasError);
      input.classList.toggle('focus:border-brand-500', !hasError);
      if (hasError) {
        input.classList.remove('focus:ring-brand-500', 'focus:border-brand-500');
        input.classList.add('focus:ring-red-500', 'focus:border-red-500');
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', `error-${fieldId}`);
      } else {
        input.classList.add('focus:ring-brand-500', 'focus:border-brand-500');
        input.classList.remove('focus:ring-red-500', 'focus:border-red-500');
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
      }
    }
  };

  const attachRealtimeValidation = (formEl, validators) => {
    if (!formEl) return;
    const handleInput = (e) => {
      const input = e.target;
      if (!input || !input.id) return;
      const validator = validators[input.id];
      if (validator && validator(input)) {
        setError(input.id, false);
      }
    };
    formEl.addEventListener('input', handleInput);
    formEl.addEventListener('change', handleInput);
  };

  const slotsContainer = document.getElementById('timeSlots');
  const hiddenTime = document.getElementById('time');
  if (slotsContainer && hiddenTime) {
    const selectSlot = (btn) => {
      if (!btn) return;
      slotsContainer.querySelectorAll('button[data-time]').forEach((b) => {
        b.classList.remove('border-brand-500', 'bg-brand-50', 'text-brand-500', 'text-brand-600', 'font-bold');
        b.classList.add('border-brand-100');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.remove('border-brand-100');
      btn.classList.add('border-brand-500', 'bg-brand-50', 'text-brand-600', 'font-bold');
      btn.setAttribute('aria-pressed', 'true');
      hiddenTime.value = btn.getAttribute('data-time') || '';
      setError('time', false);
    };

    slotsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-time]');
      if (btn) selectSlot(btn);
    });

    slotsContainer.addEventListener('keydown', (e) => {
      const buttons = Array.from(slotsContainer.querySelectorAll('button[data-time]'));
      if (!buttons.length) return;
      const currentBtn = e.target.closest('button[data-time]');
      if (!currentBtn) return;
      const index = buttons.indexOf(currentBtn);
      if (index === -1) return;

      let nextIndex = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIndex = (index + 1) % buttons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIndex = (index - 1 + buttons.length) % buttons.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = buttons.length - 1;
      }

      if (nextIndex !== -1) {
        e.preventDefault();
        buttons[nextIndex].focus();
        selectSlot(buttons[nextIndex]);
      }
    });
  }

  const showSuccessModal = (title, message, onDone, triggerElement) => {
    const modal = document.getElementById('successModal');
    const modalContent = document.getElementById('modalContent');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = modal?.querySelector('p');
    const targetElement = triggerElement || document.activeElement;

    if (modal && modalContent) {
      if (modalTitle && title) modalTitle.textContent = title;
      if (modalText && message) modalText.textContent = message;

      let isClosing = false;

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeHandler();
        }
      };

      const closeHandler = () => {
        if (isClosing) return;
        isClosing = true;
        document.removeEventListener('keydown', handleKeyDown);

        modalContent.classList.add('scale-95', 'opacity-0');
        modalContent.classList.remove('scale-100', 'opacity-100');
        setTimeout(() => {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          if (onDone) onDone();
          if (targetElement && typeof targetElement.focus === 'function') {
            targetElement.focus();
          }
        }, 300);
      };

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      // Trigger transition
      setTimeout(() => {
        modalContent.classList.remove('scale-95', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
        modal.querySelector('button')?.focus();
      }, 10);

      document.addEventListener('keydown', handleKeyDown);

      const closeBtn = modal.querySelector('button');
      closeBtn?.addEventListener('click', closeHandler, { once: true });
      modal.addEventListener('click', (ev) => {
        if (ev.target === modal) closeHandler();
      }, { once: true });
    } else {
      alert(message || title);
      if (onDone) onDone();
    }
  };

  const form = document.getElementById('appointmentForm');
  if (form) {
    attachRealtimeValidation(form, {
      firstName: (i) => i.value.trim().length >= 2,
      lastName: (i) => i.value.trim().length >= 2,
      email: (i) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim()),
      phone: (i) => /^\+?\d{7,15}$/.test(i.value.trim()),
      service: (i) => Boolean(i.value),
      date: (i) => Boolean(i.value)
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('service');
      const date = document.getElementById('date');
      const time = document.getElementById('time');
      const firstName = document.getElementById('firstName');
      const lastName = document.getElementById('lastName');
      const phone = document.getElementById('phone');
      const email = document.getElementById('email');

      const errors = [];
      const phoneValid = phone && /^\+?\d{7,15}$/.test(phone.value.trim());
      const emailValid = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

      setError('service', !service || !service.value);
      setError('date', !date || !date.value);
      setError('time', !time || !time.value);
      setError('firstName', !firstName || firstName.value.trim().length < 2);
      setError('lastName', !lastName || lastName.value.trim().length < 2);
      setError('phone', !phoneValid);
      setError('email', !emailValid);

      if (!service || !service.value) errors.push('service');
      if (!date || !date.value) errors.push('date');
      if (!time || !time.value) errors.push('time');
      if (!firstName || firstName.value.trim().length < 2) errors.push('firstName');
      if (!lastName || lastName.value.trim().length < 2) errors.push('lastName');
      if (!phoneValid) errors.push('phone');
      if (!emailValid) errors.push('email');

      if (errors.length === 0) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Sending...
        `;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;

          showSuccessModal(
            'Request Sent!',
            "Thank you for choosing BrightSmile. We've received your request and will call you shortly to confirm your appointment.",
            () => {
              form.reset();
              if (hiddenTime) hiddenTime.value = '';
              slotsContainer?.querySelectorAll('button[data-time]').forEach((b) => {
                b.classList.remove('border-brand-500', 'bg-brand-50', 'text-brand-500', 'text-brand-600', 'font-bold');
                b.classList.add('border-brand-100');
                b.setAttribute('aria-pressed', 'false');
              });
            },
            submitBtn
          );
        }, 1000);
      } else {
        let firstErrorField = document.getElementById(errors[0]);
        if (errors[0] === 'time') {
          firstErrorField = slotsContainer?.querySelector('button[data-time]');
        }
        firstErrorField?.focus();
      }
    });
  }

  const setupCharacterCounter = (textareaId, maxLength = 500) => {
    const textarea = document.getElementById(textareaId);
    if (!textarea) return;

    textarea.setAttribute('maxlength', String(maxLength));

    const counterDiv = document.createElement('div');
    counterDiv.className = 'flex justify-end mt-1 text-xs text-brand-700/60 font-medium transition-colors';
    counterDiv.setAttribute('aria-live', 'polite');

    const updateCount = () => {
      const current = textarea.value.length;
      const remaining = maxLength - current;
      counterDiv.textContent = `${current}/${maxLength} characters`;

      if (remaining < 0 || current > maxLength) {
        counterDiv.className = 'flex justify-end mt-1 text-xs font-semibold text-red-500 transition-colors';
      } else if (remaining <= 50) {
        counterDiv.className = 'flex justify-end mt-1 text-xs font-semibold text-amber-600 transition-colors';
      } else {
        counterDiv.className = 'flex justify-end mt-1 text-xs text-brand-700/60 font-medium transition-colors';
      }
    };

    textarea.parentNode.appendChild(counterDiv);
    textarea.addEventListener('input', updateCount);

    const formEl = textarea.closest('form');
    if (formEl) {
      formEl.addEventListener('reset', () => setTimeout(updateCount, 0));
    }

    updateCount();
  };

  setupCharacterCounter('message', 500);
  setupCharacterCounter('cmessage', 500);

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    attachRealtimeValidation(contactForm, {
      cname: (i) => i.value.trim().length >= 2,
      cemail: (i) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim()),
      cmessage: (i) => i.value.trim().length >= 5
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cname = document.getElementById('cname');
      const cemail = document.getElementById('cemail');
      const cmessage = document.getElementById('cmessage');

      const emailValid = cemail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cemail.value.trim());
      const nameValid = cname && cname.value.trim().length >= 2;
      const messageValid = cmessage && cmessage.value.trim().length >= 5;

      setError('cname', !nameValid);
      setError('cemail', !emailValid);
      setError('cmessage', !messageValid);

      if (nameValid && emailValid && messageValid) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Sending...
        `;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;

          showSuccessModal(
            'Message Sent!',
            "Thank you for reaching out to BrightSmile. We've received your message and our team will get back to you shortly.",
            () => {
              contactForm.reset();
            },
            submitBtn
          );
        }, 1000);
      } else {
        const firstError = !nameValid ? cname : (!emailValid ? cemail : cmessage);
        firstError?.focus();
      }
    });
  }

  const newsletterInput = document.getElementById('newsletter-email');
  if (newsletterInput) {
    const newsletterForm = newsletterInput.closest('form');
    if (newsletterForm) {
      newsletterInput.addEventListener('input', () => {
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterInput.value.trim());
        if (emailValid) {
          newsletterInput.classList.remove('border-red-500', 'focus:ring-red-500');
          newsletterInput.removeAttribute('aria-invalid');
        }
      });

      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailValid = newsletterInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterInput.value.trim());

        if (emailValid) {
          newsletterInput.classList.remove('border-red-500', 'focus:ring-red-500');
          newsletterInput.removeAttribute('aria-invalid');
          const submitBtn = newsletterForm.querySelector('button[type="submit"]');
          const originalText = submitBtn.innerHTML;
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="animate-spin h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          `;

          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

            showSuccessModal(
              'Subscribed!',
              "Thank you for subscribing! You'll now receive oral health tips and clinic updates in your inbox.",
              () => {
                newsletterForm.reset();
              },
              submitBtn
            );
          }, 800);
        } else {
          newsletterInput.classList.add('border-red-500', 'focus:ring-red-500');
          newsletterInput.setAttribute('aria-invalid', 'true');
          newsletterInput.focus();
        }
      });
    }
  }

  const backToTop = document.createElement('button');
  backToTop.innerHTML = '↑';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.className = 'fixed bottom-8 right-8 w-12 h-12 bg-brand-500 text-white rounded-full shadow-xl shadow-brand-500/30 flex items-center justify-center text-2xl z-40 transition-all duration-300 opacity-0 translate-y-10 pointer-events-none hover:bg-brand-600 active:scale-95 focus:outline-none focus:ring-4 focus:ring-brand-500/50';
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    const isVisible = window.scrollY > 400;
    backToTop.classList.toggle('opacity-0', !isVisible);
    backToTop.classList.toggle('translate-y-10', !isVisible);
    backToTop.classList.toggle('pointer-events-none', !isVisible);
    backToTop.classList.toggle('opacity-100', isVisible);
    backToTop.classList.toggle('translate-y-0', isVisible);
    backToTop.classList.toggle('pointer-events-auto', isVisible);
  });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // FAQ Accordion Logic
  const faqAccordion = document.querySelector('[data-faq-accordion]');
  if (faqAccordion) {
    faqAccordion.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const expandedButton = faqAccordion.querySelector('button[aria-expanded="true"]');
        if (expandedButton) {
          const item = expandedButton.closest('[data-faq-item]');
          const panelId = expandedButton.getAttribute('aria-controls');
          const panel = panelId ? document.getElementById(panelId) : null;
          const icon = expandedButton.querySelector('[data-faq-icon]');

          expandedButton.setAttribute('aria-expanded', 'false');
          if (panel) {
            panel.classList.remove('grid-rows-[1fr]');
            panel.classList.add('grid-rows-[0fr]');
          }
          if (icon) {
            icon.classList.remove('rotate-45');
          }
          if (item) {
            item.classList.remove('border-brand-500', 'shadow-lg', 'shadow-brand-500/10');
            item.classList.add('border-transparent', 'shadow-sm');
          }
          expandedButton.focus();
        }
      }
    });

    faqAccordion.addEventListener('click', (e) => {
      const button = e.target.closest('button[aria-controls]');
      if (!button) return;

      const item = button.closest('[data-faq-item]');
      if (!item) return;

      const panelId = button.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const icon = button.querySelector('[data-faq-icon]');
      const isExpanded = button.getAttribute('aria-expanded') === 'true';

      // Single-open pattern: Close other accordion items
      const allItems = faqAccordion.querySelectorAll('[data-faq-item]');
      allItems.forEach((otherItem) => {
        if (otherItem !== item) {
          const otherButton = otherItem.querySelector('button[aria-controls]');
          const otherPanelId = otherButton?.getAttribute('aria-controls');
          const otherPanel = document.getElementById(otherPanelId);
          const otherIcon = otherButton?.querySelector('[data-faq-icon]');

          if (otherButton && otherButton.getAttribute('aria-expanded') === 'true') {
            otherButton.setAttribute('aria-expanded', 'false');
            if (otherPanel) {
              otherPanel.classList.remove('grid-rows-[1fr]');
              otherPanel.classList.add('grid-rows-[0fr]');
            }
            if (otherIcon) {
              otherIcon.classList.remove('rotate-45');
            }
            // Reset active styles on outer item container
            otherItem.classList.remove('border-brand-500', 'shadow-lg', 'shadow-brand-500/10');
            otherItem.classList.add('border-transparent', 'shadow-sm');
          }
        }
      });

      // Toggle state of current item
      const nextState = !isExpanded;
      button.setAttribute('aria-expanded', String(nextState));

      if (panel) {
        if (nextState) {
          panel.classList.remove('grid-rows-[0fr]');
          panel.classList.add('grid-rows-[1fr]');
        } else {
          panel.classList.remove('grid-rows-[1fr]');
          panel.classList.add('grid-rows-[0fr]');
        }
      }

      if (icon) {
        if (nextState) {
          icon.classList.add('rotate-45');
        } else {
          icon.classList.remove('rotate-45');
        }
      }

      // Toggle active styles on outer item container
      if (nextState) {
        item.classList.remove('border-transparent', 'shadow-sm');
        item.classList.add('border-brand-500', 'shadow-lg', 'shadow-brand-500/10');
      } else {
        item.classList.remove('border-brand-500', 'shadow-lg', 'shadow-brand-500/10');
        item.classList.add('border-transparent', 'shadow-sm');
      }
    });
  }
});
