const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    activateTab(index);
  });

  tab.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextIndex = (index + 1) % tabs.length;
      activateTab(nextIndex);
      tabs[nextIndex].focus();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      const previousIndex = (index - 1 + tabs.length) % tabs.length;
      activateTab(previousIndex);
      tabs[previousIndex].focus();
    }

    if (event.key === "Home") {
      event.preventDefault();
      activateTab(0);
      tabs[0].focus();
    }

    if (event.key === "End") {
      event.preventDefault();
      activateTab(tabs.length - 1);
      tabs[tabs.length - 1].focus();
    }
  });
});

function activateTab(index) {
  tabs.forEach((tab, i) => {
    const selected = i === index;

    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", selected);

    panels[i].hidden = !selected;
    panels[i].classList.toggle("active", selected);
  });
}