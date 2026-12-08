const owners = new Set<symbol>();
const listeners = new Set<() => void>();
let previousOverflow: string | null = null;

function emitChange() {
  listeners.forEach((listener) => listener());
}

export function getScrollLockCount() {
  return owners.size;
}

export function subscribeToScrollLocks(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function acquireScrollLock() {
  if (typeof document === "undefined" || !document.body) return () => undefined;

  const owner = Symbol("scroll-lock-owner");
  if (owners.size === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  owners.add(owner);
  emitChange();

  let released = false;
  return () => {
    if (released) return;
    released = true;
    owners.delete(owner);
    if (owners.size === 0 && typeof document !== "undefined" && document.body) {
      document.body.style.overflow = previousOverflow ?? "";
      previousOverflow = null;
    }
    emitChange();
  };
}
