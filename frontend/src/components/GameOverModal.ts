export function bindGameOverModal(root: HTMLElement, onSubmit: (playerName: string) => Promise<void>): {
  show: () => void;
  hide: () => void;
} {
  const nameInput = root.querySelector("#player-name") as HTMLInputElement;
  const submitBtn = root.querySelector("#submit-score") as HTMLButtonElement;

  submitBtn.addEventListener("click", async () => {
    const name = nameInput.value.trim() || "Anonymous";
    await onSubmit(name);
    root.classList.remove("visible");
    nameInput.value = "";
  });

  return {
    show() {
      root.classList.add("visible");
    },
    hide() {
      root.classList.remove("visible");
    },
  };
}
