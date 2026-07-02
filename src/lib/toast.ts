/**
 * Dispatches a custom event to show a premium non-blocking toast.
 */
export function showToast(message: string, type: 'info' | 'success' | 'warning' | 'error' = 'success') {
  window.dispatchEvent(
    new CustomEvent('cortexx-toast', {
      detail: { message, type }
    })
  );
}
