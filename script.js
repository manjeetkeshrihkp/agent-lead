const leadForm = document.getElementById("leadForm");
const messagePreview = document.getElementById("messagePreview");
const whatsappLink = document.getElementById("whatsappLink");

const formatDate = (value) => {
  if (!value) {
    return "DD/MM/YYYY";
  }

  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
};

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const date = formatDate(document.getElementById("date").value);
  const internName = document.getElementById("internName").value.trim();
  const registrationName = document.getElementById("registrationName").value.trim();
  const lead = document.getElementById("lead").value.trim();
  const tokenNo = document.getElementById("tokenNo").value.trim();
  const visit = document.getElementById("visit").value.trim();
  const visitName = document.getElementById("visitName").value.trim();
  const course = document.getElementById("course").value.trim();
  const visitCounselor = document.getElementById("visitCounselor").value.trim();
  const concernedPerson = document.getElementById("concernedPerson").value.trim();
  const placeVisit = document.getElementById("placeVisit").value.trim();
  const visitStartTime = document.getElementById("visitStartTime").value;
  const visitEndTime = document.getElementById("visitEndTime").value;

  const admissionName = document.getElementById("admissionName").value.trim();
  const admissionLead = document.getElementById("admissionLead").value.trim();
  const enrollmentNumber = document.getElementById("enrollmentNumber").value.trim();
  const admissionCounselor = document.getElementById("admissionCounselor").value.trim();
  const admissionStartTime = document.getElementById("admissionStartTime").value;
  const admissionEndTime = document.getElementById("admissionEndTime").value;

  const message = [
    `Date:- ${date} (${internName})`,
    `Registration Name:- ${registrationName}`,
    `Lead :- ${lead}`,
    `Token no:- ${tokenNo}`,
    `Visit:- ${visit}`,
    `Name:- ${visitName}`,
    `Lead# Course :- ${course}`,
    `Counselor:- ${visitCounselor}`,
    `Concerned Person:- ${concernedPerson}`,
    `Place visit:- ${placeVisit}`,
    `Start time:- ${visitStartTime}`,
    `End time:- ${visitEndTime}`,
    "",
    "Admission Process:-",
    `Name:- ${admissionName}`,
    `Lead# ${admissionLead}`,
    `Enrollment number:- ${enrollmentNumber}`,
    `Counselor:- ${admissionCounselor}`,
    `Start time:- ${admissionStartTime}`,
    `End time:- ${admissionEndTime}`,
  ].join("\n");

  messagePreview.value = message;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
  whatsappLink.href = whatsappUrl;
  whatsappLink.classList.remove("disabled");
  whatsappLink.setAttribute("aria-disabled", "false");
});
