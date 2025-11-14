window.onload = () => {
  const toggle = (ev) => {
    const OPEN = "icons/eye.svg";
    const CLOSE = "icons/eye-off.svg";

    const target = ev.target;
    if (!(target instanceof HTMLImageElement)) {
      throw new Error("Target is not image element");
    }

    const type = target.getAttribute("data-type");
    if (type === null) {
      throw new Error("data-type is not defined");
    }

    const found = document.querySelectorAll(`input[data-type="${type}"]`);
    for (let i = 0; i < found.length; i++) {
      const f = found[i];

      if (target.src.endsWith(OPEN)) {
        f.type = "text";
        target.src = CLOSE;
      } else if (target.src.endsWith(CLOSE)) {
        f.type = "password";
        target.src = OPEN;
      } else {
        throw new Error(`image src "${target.src}" is invalid`);
      }
    }
  };

  const imgs = document.querySelectorAll(".toggle-password");
  imgs.forEach((i) => i.addEventListener("click", toggle));

  window.onload = null;
};
