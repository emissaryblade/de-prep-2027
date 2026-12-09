(() => {
  const PRICE = { 45: 1100, 60: 1400, 90: 1900 };
  const TARIFF = { value: 1, comfort: 1.35, power: 1.8 };
  const TARIFF_NAMES = {
    value: "Выгодный",
    comfort: "Комфортный",
    power: "Усиленный",
  };

  function calc() {
    const durEl = document.querySelector("#duration");
    const countEl = document.querySelector("#count");
    const tariffEl = document.querySelector('input[name="tariff"]:checked');
    const totalEl = document.querySelector("#total");
    const hintEl = document.querySelector("#calc-hint");

    if (!durEl || !countEl || !tariffEl || !totalEl) return;

    const dur = Number(durEl.value) || 60;
    const rawCount = Number(countEl.value);
    const count = Number.isFinite(rawCount) && rawCount > 0 ? rawCount : 0;
    const tariff = tariffEl.value in TARIFF ? tariffEl.value : "comfort";
    const basePrice = PRICE[dur] ?? PRICE[60];

    const total = Math.round(basePrice * count * TARIFF[tariff]);
    totalEl.textContent = new Intl.NumberFormat("ru-RU").format(total) + " ₽";

    if (hintEl) {
      hintEl.textContent = `${dur} мин · ${count} занятий · ${TARIFF_NAMES[tariff]}`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const controls = document.querySelectorAll(
      '#duration, #count, input[name="tariff"]',
    );
    controls.forEach((el) => {
      el.addEventListener("input", calc);
      el.addEventListener("change", calc);
    });
    calc();
  });
})();
