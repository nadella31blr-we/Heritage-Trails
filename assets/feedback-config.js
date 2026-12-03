// Optional: send feedback to a Google Form so the team gets a response sheet (APDG3-45).
// 1. Make a Google Form with short-answer questions: Walk, Rating, Comments, Time.
// 2. Find each question's entry number (entry.123456789) in the form's pre-filled link.
// 3. Link the form to a Google Sheet, then File > Share > Publish to web > choose the responses sheet and CSV.
// Example:
// window.HT_FEEDBACK = { url: "https://docs.google.com/forms/d/e/FORM_ID/formResponse",
//   fields: { trail: "entry.111", rating: "entry.222", comments: "entry.333", time: "entry.444" },
//   csvUrl: "https://docs.google.com/spreadsheets/d/e/SHEET_ID/pub?output=csv" };
window.HT_FEEDBACK = window.HT_FEEDBACK || null;
