function toggleMenu() {

  document
    .getElementById("header")
    .classList
    .toggle("nav-open");

}


document
  .querySelectorAll("nav a")
  .forEach(function (a) {

    a.addEventListener("click", function () {

      document
        .getElementById("header")
        .classList
        .remove("nav-open");

    });

  });



function submitForm(event) {

  event.preventDefault();


  const name =
    document
      .getElementById("name")
      .value
      .trim();


  const phone =
    document
      .getElementById("phone")
      .value
      .trim();


  const requirement =
    document
      .getElementById("requirement")
      .value;


  const message =
    document
      .getElementById("message")
      .value
      .trim();


  const text =

    `Hello Jhansi Infratech,

Name: ${name}

Phone: ${phone}

Requirement: ${requirement}

Message: ${message}`;


  const whatsappURL =

    "https://wa.me/919140824837?text=" +
    encodeURIComponent(text);


  window.open(
    whatsappURL,
    "_blank"
  );


  document
    .getElementById("form-status")
    .textContent =
    "Your enquiry is ready to send on WhatsApp.";

}