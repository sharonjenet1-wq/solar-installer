"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      primaryNav.classList.remove("is-open");
    }
  });
}

const calculatorForm = document.querySelector("#calculator-form");
const calculatorError = document.querySelector("#calculator-error");
const calculatorResults = document.querySelector("#calculator-results");

calculatorForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const billInput = document.querySelector("#monthly-bill");
  const rateInput = document.querySelector("#electricity-rate");
  const monthlyBill = Number(billInput.value);
  const electricityRate = Number(rateInput.value);

  calculatorError.hidden = true;
  calculatorResults.hidden = true;

  if (!calculatorForm.reportValidity()) return;

  if (!Number.isFinite(monthlyBill) || monthlyBill <= 0 || !Number.isFinite(electricityRate) || electricityRate <= 0) {
    calculatorError.textContent = "Enter a monthly bill and electricity rate greater than zero.";
    calculatorError.hidden = false;
    return;
  }

  const estimatedMonthlyUsage = monthlyBill / electricityRate;
  const estimatedMonthlySavings = monthlyBill * 0.75;
  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  document.querySelector("#monthly-result").textContent = currency.format(estimatedMonthlySavings);
  document.querySelector("#yearly-result").textContent = currency.format(estimatedMonthlySavings * 12);
  document.querySelector("#usage-result").textContent =
    `Based on about ${Math.round(estimatedMonthlyUsage).toLocaleString("en-US")} kWh/month and a 75% bill offset.`;
  calculatorResults.hidden = false;
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const requiredFields = [
  { input: "customer-name", error: "name-error", label: "Name", validate: (value) => value.trim().length >= 2, message: "Please enter at least 2 characters." },
  { input: "customer-email", error: "email-error", label: "Email address", validate: (value, element) => element.validity.valid && value.trim() !== "", message: "Please enter a valid email address." },
  { input: "customer-phone", error: "phone-error", label: "Phone number", validate: (value) => value.replace(/\D/g, "").length >= 7, message: "Please enter a phone number with at least 7 digits." },
  { input: "customer-location", error: "location-error", label: "Location", validate: (value) => value.trim().length > 0, message: "Please enter your city or ZIP code." },
  { input: "customer-message", error: "message-error", label: "Message", validate: (value) => value.trim().length >= 10, message: "Please enter at least 10 characters." }
];

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.hidden = true;
  formStatus.textContent = "";
  let firstInvalidField = null;
  let isValid = true;

  requiredFields.forEach((field) => {
    const input = document.getElementById(field.input);
    const error = document.getElementById(field.error);
    const fieldIsValid = field.validate(input.value, input);
    input.setAttribute("aria-invalid", String(!fieldIsValid));
    error.textContent = fieldIsValid ? "" : field.message;

    if (!fieldIsValid) {
      isValid = false;
      firstInvalidField ||= input;
    }
  });

  if (!isValid) {
    formStatus.textContent = "Please check the highlighted fields and try again.";
    formStatus.hidden = false;
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = "Thanks for your interest! This demo form does not send or store your details.";
  formStatus.hidden = false;
  contactForm.reset();
  requiredFields.forEach((field) => {
    document.getElementById(field.input).removeAttribute("aria-invalid");
    document.getElementById(field.error).textContent = "";
  });
});

requiredFields.forEach((field) => {
  const input = document.getElementById(field.input);
  input?.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    document.getElementById(field.error).textContent = "";
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
