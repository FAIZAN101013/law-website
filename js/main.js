const quickContact = document.querySelector('.quick-actions');
const quickToggle = quickContact.querySelector('.quick-toggle');
const quickMobile = matchMedia('(max-width: 570px)');
function setQuickContact(open) {
  quickToggle.setAttribute('aria-expanded', String(open));
}
quickToggle.addEventListener('click', () => setQuickContact(quickToggle.getAttribute('aria-expanded') === 'false'));
quickMobile.addEventListener('change', () => setQuickContact(false));
document.addEventListener('click', event => {
  if (!quickContact.contains(event.target) && !event.target.closest("dialog")) setQuickContact(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && quickToggle.getAttribute('aria-expanded') === 'true' && !document.querySelector('dialog[open]')) {
    setQuickContact(false);
    quickToggle.focus();
  }
});

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  setMenu(false);
  const target = document.querySelector(link.hash);
  target.querySelector('h2')?.setAttribute('tabindex', '-1');
  target.querySelector('h2')?.focus({preventScroll: true});
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true' && !document.querySelector('dialog[open]')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 790px)').addEventListener('change', () => setMenu(false));

function openDialog(dialog, trigger) {
  setMenu(false);
  dialog.showModal();
  dialog.addEventListener('close', () => trigger.focus({preventScroll: true}), {once: true});
}
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

const booking = document.querySelector('#booking');
const bookingForm = document.querySelector('#booking-form');
const dateInput = bookingForm.elements.date;
function localDate() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  bookingForm.reset();
  bookingForm.querySelector('.status').textContent = '';
  dateInput.min = localDate();
  bookingForm.elements.topic.value = button.dataset.topic || '';
  openDialog(booking, button);
}));
bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  dateInput.min = localDate();
  if (!bookingForm.reportValidity()) return;
  const details = new FormData(bookingForm);
  const date = new Date(details.get('date') + 'T12:00:00').toLocaleDateString(undefined, {dateStyle: 'long'});
  bookingForm.querySelector('.status').textContent =
    'Demo request preview: ' + details.get('topic') + ' · ' + date + ', ' + details.get('time') + ' · ' +
    details.get('format') + '. No appointment was scheduled.';
  booking.querySelector('.status').scrollIntoView({block: 'nearest'});
});

const contactForm = document.querySelector('#contact-form');
const requiredMessages = {
  name: 'Enter a full name.',
  email: 'Enter an email address.',
  message: 'Enter a message.',
  topic: 'Choose a practice area.',
  date: 'Choose a preferred date.',
  time: 'Choose a preferred time.'
};
for (const form of [bookingForm, contactForm]) {
  const fields = [...form.querySelectorAll('[required]')];
  fields.forEach(field => {
    const error = document.createElement('span');
    error.id = form.id + '-' + field.name + '-error';
    error.className = 'field-error';
    error.hidden = true;
    field.after(error);
    field.setAttribute('aria-describedby', error.id);

    function showError() {
      let message = '';
      if (field.validity.badInput) message = 'Enter a valid date.';
      else if (!field.value.trim()) message = requiredMessages[field.name];
      else if (field.validity.typeMismatch) message = 'Enter an email address in the format name@example.com.';
      else if (field.validity.rangeUnderflow) message = 'Choose today or a future date.';
      else if (!field.validity.valid) message = field.validationMessage;
      error.textContent = message;
      error.hidden = !message;
      if (message) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }

    field.addEventListener('invalid', showError);
    field.addEventListener('blur', () => {
      if (field.value || !error.hidden) showError();
    });
    field.addEventListener('input', () => {
      field.setCustomValidity(field.value && !field.value.trim() ? requiredMessages[field.name] : '');
      if (!error.hidden) showError();
      form.querySelector('.status').textContent = '';
    });
    form.addEventListener('reset', () => {
      field.setCustomValidity('');
      field.removeAttribute('aria-invalid');
      error.hidden = true;
      error.textContent = '';
    });
  });
}
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  contactForm.reset();
  contactForm.querySelector('.status').textContent = 'Demo form validated. Your message was not sent.';
});

const channel = document.querySelector('#channel');
const channelLink = document.querySelector('#channel-link');
document.querySelectorAll('[data-channel]').forEach(button => button.addEventListener('click', () => {
  const phone = button.dataset.channel === 'phone';
  channel.querySelector('h2').textContent = phone ? 'Click to call' : 'Open WhatsApp';
  channel.querySelector('#channel-note').textContent = phone
    ? 'This link opens your dialer with a fictional example number.'
    : 'This link opens the WhatsApp share interface with sample text and no preset recipient.';
  channelLink.href = phone ? 'tel:+12025550142' : 'https://wa.me/?text=Merrow%20Legal%20website%20demo';
  channelLink.textContent = phone ? 'Open dialer' : 'Continue to WhatsApp';
  channelLink.target = phone ? '_self' : '_blank';
  channelLink.rel = 'noopener noreferrer';
  openDialog(channel, button);
}));

const assistant = document.querySelector('#assistant');
const chatForm = document.querySelector('#chat-form');
const chatLog = document.querySelector('#chat-log');
const responses = [
  [/\b(fee|fees|price|pricing|cost|payment|charge|expensive)\b/i, 'Fees would be discussed after reviewing the scope. The demo does not quote fees.'],
  [/\b(prepare|preparation|bring|documents|ready)\b/i, 'Prepare a short timeline, a list of questions and a summary of relevant documents. Use sample details in this demo.'],
  [/\b(areas?|corporate|estate|disputes?|property|practice|commercial)\b/i, 'The concept covers Corporate & Commercial, Dispute Resolution, Real Estate and Private Client matters.'],
  [/\b(book|booking|appointment|appointments|consultation|virtual|video|meeting|schedule)\b/i, 'Select Book a consultation to try the demo. You can choose a video call or an in-person meeting and preview a preferred time.']
];
function answer(question) {
  const reply = responses.find(([pattern]) => pattern.test(question))?.[1]
    || 'I can answer demo questions about appointments, preparation, fees and practice areas. Try one of the suggested topics.';
  for (const [sender, message] of [['You', question], ['Assistant', reply]]) {
    const entry = document.createElement('p');
    const name = document.createElement('strong');
    name.textContent = sender + ' · ';
    entry.append(name, message);
    chatLog.append(entry);
  }
  chatLog.scrollTop = chatLog.scrollHeight;
}
document.querySelector('[data-assistant]').addEventListener('click', event => openDialog(assistant, event.currentTarget));
assistant.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => answer(button.dataset.question)));
chatForm.elements.question.addEventListener('input', event => event.target.setCustomValidity(''));
chatForm.addEventListener('submit', event => {
  event.preventDefault();
  const field = chatForm.elements.question;
  const question = field.value.trim();
  if (!question) {
    field.setCustomValidity('Enter a question.');
    field.reportValidity();
    return;
  }
  answer(question);
  chatForm.reset();
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  }), {threshold: 0.06});
  document.querySelectorAll('[data-reveal]').forEach(section => {
    section.classList.add('reveal-ready');
    observer.observe(section);
  });
}
