const NOTIFICATION_EMAIL = 'YOUR_EMAIL@example.com';

function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents);
    const scriptProperties = PropertiesService.getScriptProperties();
    const expectedKey = scriptProperties.getProperty('APP_SCRIPT_API_KEY');
    const suppliedKey =
      data.api_key ||
      data.apiKey ||
      (event.parameter && (event.parameter.api_key || event.parameter.apiKey));

    if (!expectedKey || !constantTimeEquals(suppliedKey, expectedKey)) {
      return jsonResponse({ success: false, message: 'Unauthorized' });
    }

    switch (data.action || (event.parameter && event.parameter.action)) {
      case 'enquiry':
        return sendEnquiry(data);
      case 'subscribe':
        return sendSubscription(data);
      case 'otp':
        return sendOtp(data);
      default:
        return jsonResponse({ success: false, message: 'Unknown action' });
    }
  } catch (error) {
    console.error('Mail request failed: ' + String(error));
    return jsonResponse({
      success: false,
      message: 'Unable to send email. Check Apps Script mail authorization and quota.',
    });
  }
}

function sendEnquiry(data) {
  const name = clean(data.name, 100);
  const email = clean(data.email, 254);
  const phone = clean(data.phone, 30);
  const city = clean(data.city, 100);
  const option = clean(data.option, 50);
  const address = clean(data.address, 500);
  const options = ['Become an Agent', 'Business Partner', 'Customer'];

  if (!name || !isValidEmail(email) || !phone || !city || !options.includes(option)) {
    return jsonResponse({ success: false, message: 'Invalid enquiry details' });
  }

  MailApp.sendEmail({
    to: NOTIFICATION_EMAIL,
    replyTo: email,
    subject: 'New Nexwik enquiry',
    body: [
      'New enquiry from the Nexwik website',
      '',
      'Name: ' + name,
      'Email: ' + email,
      'Phone: ' + phone,
      'City: ' + city,
      'Interested in: ' + option,
      'Address: ' + (address || 'Not provided'),
    ].join('\n'),
  });

  return jsonResponse({ success: true });
}

function sendSubscription(data) {
  const email = clean(data.email, 254);
  if (!isValidEmail(email)) {
    return jsonResponse({ success: false, message: 'Invalid email address' });
  }

  MailApp.sendEmail({
    to: NOTIFICATION_EMAIL,
    subject: 'New Nexwik newsletter subscription',
    body: 'A visitor requested newsletter updates.\n\nEmail: ' + email,
  });

  return jsonResponse({ success: true });
}

function sendOtp(data) {
  const email = clean(data.email, 254);
  const otp = String(data.otp || '');

  if (!isValidEmail(email) || !/^\d{6}$/.test(otp)) {
    return jsonResponse({ success: false, message: 'Invalid OTP request' });
  }

  MailApp.sendEmail({
    to: email,
    subject: 'Your Nexwik verification code',
    body:
      'Your Nexwik verification code is: ' +
      otp +
      '\n\nDo not share this code with anyone.',
  });

  return jsonResponse({ success: true });
}

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function constantTimeEquals(actual, expected) {
  if (typeof actual !== 'string' || typeof expected !== 'string') return false;
  let difference = actual.length ^ expected.length;
  const length = Math.max(actual.length, expected.length);

  for (let i = 0; i < length; i++) {
    difference |= (actual.charCodeAt(i) || 0) ^ (expected.charCodeAt(i) || 0);
  }

  return difference === 0;
}

function authorizeMailService() {
  MailApp.getRemainingDailyQuota();
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
