interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div id="toastMsg" className={`toast-msg${message ? ' show' : ''}`}>
      {message || ''}
    </div>
  );
}
