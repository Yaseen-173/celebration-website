document.addEventListener('DOMContentLoaded', () => {
  const countdownContainer = document.getElementById('countdown');
  if (!countdownContainer) return;

  const targetDateStr = countdownContainer.getAttribute('data-date');
  if (!targetDateStr) return;

  const targetDate = new Date(targetDateStr).getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    const celebrationMsg = document.getElementById('celebration-message');

    if (difference <= 0) {
      if (daysElement) daysElement.innerText = '00';
      if (hoursElement) hoursElement.innerText = '00';
      if (minutesElement) minutesElement.innerText = '00';
      if (secondsElement) secondsElement.innerText = '00';
      if (celebrationMsg) celebrationMsg.innerHTML = '🎉 Today is the Celebration Day! 🎉';
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if (daysElement) daysElement.innerText = days < 10 ? '0' + days : days;
    if (hoursElement) hoursElement.innerText = hours < 10 ? '0' + hours : hours;
    if (minutesElement) minutesElement.innerText = minutes < 10 ? '0' + minutes : minutes;
    if (secondsElement) secondsElement.innerText = seconds < 10 ? '0' + seconds : seconds;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});
