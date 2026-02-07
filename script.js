const form = document.getElementById("supportForm");
const responseBox = document.getElementById("aiResponse");
const responseText = document.getElementById("responseText");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const issue = document.getElementById("issue").value;

  // Mock AI logic (concept-level)
  let aiMessage = "";

  if (issue === "medical") {
    aiMessage = `Hello ${name}, thank you for reaching out. Our AI assistant has noted your medical concern and recommends consulting a healthcare professional. Our team will contact you shortly.`;
  } else if (issue === "appointment") {
    aiMessage = `Hi ${name}, your appointment-related request has been received. Our system will help schedule or guide you within 24 hours.`;
  } else if (issue === "volunteer") {
    aiMessage = `Thank you ${name} for your interest in volunteering! Our AI assistant has shared your details with the NGO team.`;
  } else {
    aiMessage = `Hi ${name}, thank you for contacting us. Our support team will review your message and respond soon.`;
  }

  responseText.innerText = aiMessage;
  responseBox.classList.remove("hidden");
  form.reset();
});
