import ConfirmDialog from '@/components/confirm_dialog';
import CreditDialog from '@/components/credit_dialog';
import { localStorageService } from '@/components/local_storage_service';
import { useState } from 'react';
import { AiOutlineCloseSquare } from 'react-icons/ai';
import { IoMenu } from 'react-icons/io5';

export default function Header(): React.ReactElement {
  const [confirmIsOpen, setConfirmIsOpen] = useState(false);
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  const close = () => {
    setDialogIsOpen(false);
  };

  const handleConfirmButton = (isOk: boolean) => {
    setConfirmIsOpen(false);
    if (isOk) {
      localStorageService.reset();
      window.location.reload();
    }
  };

  return (
    <header className="p-2 sticky top-0 bg-primary text-white shadow z-50 mb-2 drawer drawer-end">
      <input id="drawer-1" type="checkbox" className="drawer-toggle" />
      <h1 className="text-2xl flex drawer-content items-center">
        <span className="flex-1">暗記さん</span>
        <label htmlFor="drawer-1">
          <IoMenu />
        </label>
      </h1>
      <div className="drawer-side">
        <label htmlFor="drawer-1" aria-label="close sidebar" className="drawer-overlay"></label>
        <ul className="menu bg-base-200 min-h-full w-50 p-4 text-black">
          <label htmlFor="drawer-1" aria-label="close sidebar">
            <AiOutlineCloseSquare />
          </label>
          <li>
            <button onClick={() => setConfirmIsOpen(true)}>データリセット</button>
          </li>
          <li>
            <button onClick={() => setDialogIsOpen(true)}>ライセンス</button>
          </li>
        </ul>
      </div>
      <CreditDialog isOpen={dialogIsOpen} close={close} />
      <ConfirmDialog
        isOpen={confirmIsOpen}
        message={'データをリセットします'}
        handleButton={handleConfirmButton}
      />
    </header>
  );
}
