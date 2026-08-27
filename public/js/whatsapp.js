/**
 * Handles generating and launching WhatsApp click-to-chat URL
 * for sending wishes directly to celebration host/celebrant.
 */
function sendWhatsAppWish(event, formElement) {
  event.preventDefault();

  const whatsappNumber = formElement.getAttribute('data-whatsapp-number');
  const celebrantName = formElement.getAttribute('data-celebrant-name') || 'Celebrant';
  const occasionType = formElement.getAttribute('data-occasion-type') || 'Celebration';

  const visitorNameInput = formElement.querySelector('[name="visitorName"]');
  const wishMessageInput = formElement.querySelector('[name="wishMessage"]');

  const visitorName = visitorNameInput ? visitorNameInput.value.trim() : '';
  const wishMessage = wishMessageInput ? wishMessageInput.value.trim() : '';

  if (!visitorName || !wishMessage) {
    alert('Please enter your name and wish message.');
    return false;
  }

  if (!whatsappNumber) {
    alert('WhatsApp contact number is not set for this celebration.');
    return false;
  }

  // Sanitize phone number (digits only)
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  // Format rich WhatsApp text message
  const rawText = `Hi ${celebrantName}! Wishing you a wonderful ${occasionType}! 🎉\n\n` +
                  `*Name:* ${visitorName}\n` +
                  `*Message:* ${wishMessage}\n\n` +
                  `Sent with ❤️ via CelebrationHub`;

  const encodedText = encodeURIComponent(rawText);
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedText}`;

  // Open WhatsApp chat in a new browser tab/window
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  // If user selected "Also post on Wishes Wall", submit form to backend
  const saveToWallCheck = formElement.querySelector('#saveToWallCheck');
  if (saveToWallCheck && saveToWallCheck.checked) {
    formElement.submit();
  } else {
    // Reset inputs and close modal if in modal
    formElement.reset();
    const modalEl = formElement.closest('.modal');
    if (modalEl && typeof bootstrap !== 'undefined') {
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      if (modalInstance) modalInstance.hide();
    }
  }

  return false;
}
