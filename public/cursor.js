(() => {
  const dot = document.getElementById("custom-cursor-circle");
  if (!dot) return;
  const hide = () => {
    document.documentElement.classList.remove("cursor-active");
    dot.style.visibility = "hidden";
  };
  hide();
  let frame = 0;
  let x, y;
  function move(event) {
    if (event.pointerType !== "mouse" ||
        event.target.closest("dialog, iframe")) return hide();
    x = event.clientX;
    y = event.clientY;
    if (event.type !== "pointermove" || dot.style.visibility !== "visible") {
      dot.classList.toggle("above-link", !!event.target.closest(
        "a, button, [role=button], .video-icon-color, .bottom-info-video"
      ));
      document.documentElement.classList.add("cursor-active");
      dot.style.visibility = "visible";
    }
    if (!frame) frame = requestAnimationFrame(() => {
      dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      frame = 0;
    });
  }
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerover", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", hide);
  window.addEventListener("blur", hide);
  document.addEventListener("pointerdown", move, { passive: true });
})();
