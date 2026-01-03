import { useEffect, useRef } from 'react';

type Props = {
  isOpen?: boolean;
  children: React.ReactNode;
};

const Dialog = ({ isOpen, children }: Props): React.ReactElement => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (!dialogElement) {
      return;
    }
    if (isOpen) {
      if (dialogElement.hasAttribute('open')) {
        return;
      }
      dialogElement.showModal();
    } else {
      if (!dialogElement.hasAttribute('open')) {
        return;
      }
      dialogElement.close();
    }
  }, [isOpen]);

  return (
    <dialog className="modal-backdrop p-2" ref={dialogRef}>
      {children}
    </dialog>
  );
};

export default Dialog;
