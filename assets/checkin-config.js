// Optional: save every check-in to a Google Form so the team gets a response sheet (APDG3-41).
// 1. Make a Google Form with four short-answer questions: Walk, Stop, Mobile number, Time.
// 2. Open the form's pre-filled link to find the entry numbers (entry.123456789) for each question.
// 3. Replace null below, using the form's address that ends in /formResponse.
// Example:
// window.HT_CHECKIN = { url: "https://docs.google.com/forms/d/e/FORM_ID/formResponse",
//   fields: { trail: "entry.111", stop: "entry.222", phone: "entry.333", time: "entry.444" } };
window.HT_CHECKIN = window.HT_CHECKIN || null;
