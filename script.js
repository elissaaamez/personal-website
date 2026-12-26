// Quiz: compare the selected answers with the correct answers.
const correctAnswers = [0, 1, 2, 0, 1, 1, 2, 1, 0, 2, 0, 1];
const answerText = ["Hyper Text Markup Language", "<a>", "CSS", "<main>", "color", "Adding interactivity", "password", "<ul>", "#menu", "href", "getElementById()", "display: flex"];

const quiz = document.getElementById("quiz-form");
if (quiz) {
  const result = document.getElementById("quiz-result");
  quiz.addEventListener("submit", function (event) {
    event.preventDefault();
    const responses = new FormData(quiz);
    let score = 0;
    const list = document.getElementById("answers");
    list.innerHTML = "";
    for (let i = 0; i < correctAnswers.length; i++) {
      const selected = Number(responses.get("q" + (i + 1)));
      const correct = selected === correctAnswers[i];
      if (correct) {
        score++;
      }
      const item = document.createElement("li");
      item.textContent = answerText[i] + (correct ? " (Correct)" : " (Incorrect)");
      item.className = correct ? "correct" : "incorrect";
      list.appendChild(item);
    }
    document.getElementById("score").textContent =
      score + " / " + correctAnswers.length;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth" });
  });
  quiz.addEventListener("reset", function () {
    result.hidden = true;
  });
}

// Contact: set the recipient before publishing the site.
// Sending is done through the visitor's email app, not through a server.
const contactEmail = "emezghani5@gmail.com";
const contact = document.getElementById("contact-form");
if (contact) {
  contact.addEventListener("submit", function (event) {
    event.preventDefault();
    const data = new FormData(contact);
    const status = document.getElementById("contact-status");
    const subject = data.get("subject");
    const body = "Name: " + data.get("name") + "\nEmail: " + data.get("email")
      + "\n\n" + data.get("message");
    window.location.href = "mailto:" + contactEmail + "?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Your message is ready in your email application. Send it from there.";
  });
}
