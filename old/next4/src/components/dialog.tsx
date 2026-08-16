import { useEffect, useRef } from "react";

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
      if (dialogElement.hasAttribute("open")) {
        return;
      }
      dialogElement.showModal();
    } else {
      if (!dialogElement.hasAttribute("open")) {
        return;
      }
      dialogElement.close();
    }
  }, [isOpen]);

  return (
    <dialog className="modal" ref={dialogRef}>
      <div className="modal-box">{children}</div>
    </dialog>
  );
};

export default Dialog;
