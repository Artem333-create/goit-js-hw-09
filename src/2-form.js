const form = document.querySelector('.feedback-form');

const formState = {
  email: '',
  message: '',
};

const STORAGE_KEY = 'feedback-form-state';

// Відновлення збережених даних
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  const data = JSON.parse(savedData);

  formState.email = data.email ?? '';
  formState.message = data.message ?? '';

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

// Збереження даних під час введення
form.addEventListener('input', event => {
  const { name, value } = event.target;

  formState[name] = value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

// Відправлення форми
form.addEventListener('submit', event => {
  event.preventDefault();

  formState.email = form.elements.email.value.trim();
  formState.message = form.elements.message.value.trim();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });

  localStorage.removeItem(STORAGE_KEY);

  formState.email = '';
  formState.message = '';

  form.reset();
});
