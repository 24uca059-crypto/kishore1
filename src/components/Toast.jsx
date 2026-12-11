export default function Toast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-gutter-lg right-gutter-lg z-50">
      <div
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-gutter-md bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm border border-accent shadow-editorial"
      >
        <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
          check_circle
        </span>
        <span className="font-body text-body-md">{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss feedback"
          className="ml-gutter-sm text-on-primary hover:text-accent transition-colors"
        >
          <span className="material-symbols-outlined text-title-md">close</span>
        </button>
      </div>
    </div>
  );
}
