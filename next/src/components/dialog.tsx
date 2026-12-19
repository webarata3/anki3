import clsx from 'clsx';
import { useEffect, useRef } from 'react';

type Props = {
  isOpen: boolean;
  close: () => void;
  children: React.ReactNode;
};

export default function Dialog({ isOpen, close, children }: Props): React.ReactElement {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else if (dialog.open) {
      const timer = setTimeout(() => {
        dialog.close();
      }, 200); // animation と同じ時間
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} className="modal w-full h-screen">
      <div className={clsx('modal-box', isOpen ? 'animate-dialog-in' : 'animate-dialog-out')}>
        {children}
      </div>
      <div className="modal-backdrop h-screen">
        <button onClick={close}>close</button>
      </div>
    </dialog>
  );
}
