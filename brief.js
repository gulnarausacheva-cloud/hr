"use strict";

const form = document.querySelector("#pilot-form");
const result = document.querySelector("#result");
const output = document.querySelector("#output");
const status = document.querySelector("#status");
const company = document.querySelector("#company");
const task = document.querySelector("#task");
const metricField = document.querySelector("#metric");
const requiredFields = [company, task];

for (const field of requiredFields) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  for (const field of requiredFields) {
    if (!field.value.trim()) {
      field.setCustomValidity("Пожалуйста, заполните это поле.");
      field.reportValidity();
      return;
    }
  }

  const metric = metricField.value.trim();
  const lines = [
    "Бриф для TeamFit",
    "",
    "Компания: " + company.value.trim(),
    "Задача: " + task.value.trim(),
  ];
  if (metric) lines.push("Рабочий показатель: " + metric);
  output.value = lines.join("\n");
  result.hidden = false;
  status.textContent = "Бриф готов. Скопируйте или скачайте его для отправки.";
  output.focus();
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Бриф скопирован.";
  } catch {
    output.select();
    status.textContent = "Текст выделен. Скопируйте его с клавиатуры или скачайте файл.";
  }
});

document.querySelector("#download").addEventListener("click", () => {
  const blob = new Blob([output.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "TeamFit_brief.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Началось скачивание брифа.";
});
