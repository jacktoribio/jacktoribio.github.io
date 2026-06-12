const SWIPE_THRESHOLD = 30;

function createSwipeHandler(element, onSwipe) {
  let startX = 0;
  let startY = 0;
  let isDragging = false;
  let currentDir = null;

  function getDirection(dx, dy) {
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);
    if (absDx < SWIPE_THRESHOLD && absDy < SWIPE_THRESHOLD) return null;
    return absDx > absDy ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
  }

  function handleStart(x, y) {
    startX = x;
    startY = y;
    isDragging = true;
    currentDir = null;
    element.classList.add("swiping");
  }

  function handleMove(x, y) {
    if (!isDragging) return;
    const dx = x - startX;
    const dy = y - startY;
    element.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.05}deg)`;

    const dir = getDirection(dx, dy);
    if (dir !== currentDir) {
      currentDir = dir;
      element.dispatchEvent(new CustomEvent("dirchange", { detail: { direction: dir } }));
    }
  }

  function handleEnd(x, y) {
    if (!isDragging) return;
    isDragging = false;
    element.classList.remove("swiping");
    element.style.transform = "";

    const dx = x - startX;
    const dy = y - startY;
    const dir = getDirection(dx, dy);
    if (dir) onSwipe(dir);
  }

  // Touch events
  element.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    handleStart(t.clientX, t.clientY);
  }, { passive: true });

  element.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    handleMove(t.clientX, t.clientY);
  }, { passive: true });

  element.addEventListener("touchend", (e) => {
    const t = e.changedTouches[0];
    handleEnd(t.clientX, t.clientY);
  }, { passive: true });

  // Mouse events
  function onMouseDown(e) {
    handleStart(e.clientX, e.clientY);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  }

  function onMouseMove(e) {
    handleMove(e.clientX, e.clientY);
  }

  function onMouseUp(e) {
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
    handleEnd(e.clientX, e.clientY);
  }

  element.addEventListener("mousedown", onMouseDown);

  // Cleanup method
  return () => {
    element.removeEventListener("touchstart", handleStart);
    element.removeEventListener("touchmove", handleMove);
    element.removeEventListener("touchend", handleEnd);
    element.removeEventListener("mousedown", onMouseDown);
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };
}
