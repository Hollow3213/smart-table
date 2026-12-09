import { createComparison, defaultRules } from "../lib/compare.js";

// @todo: #4.3 — настроить компаратор
const compare = createComparison(defaultRules);

export function initFiltering(elements, indexes) {
  // @todo: #4.1 — заполнить выпадающие списки опциями
  Object.keys(indexes).forEach((elementName) => {
    elements[elementName].append(
      ...Object.values(indexes[elementName]).map((name) => {
        const el = document.createElement("option");
        el.textContent = name;
        el.value = name;
        return el;
      }),
    );
  });

  return (data, state, action) => {
    // @todo: #4.2 — обработать очистку поля
    if (action && action.name === "clear") {
      const parent = action.parentElement;
      const input = parent.querySelector("input");
      if (input) {
        input.value = "";
      }
      const field = action.dataset.field;
      if (field in state) {
        state[field] = "";
      }
    }

    // @todo: #4.5 — отфильтровать данные используя компаратор
    const target = {
      ...state,
      total: [state.totalFrom, state.totalTo],
    };
    return data.filter((row) => compare(row, target));
  };
}
