'use client';

import ConfirmDialog from '@/components/confirm_dialog';
import CreditDialog from '@/components/credit_dialog';
import Dialog from '@/components/dialog';
import { localStorageService } from '@/components/local_storage_service';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { AiOutlineCloseSquare } from 'react-icons/ai';
import { IoMenu } from 'react-icons/io5';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const emptySubscribe = (): (() => void) => () => {};

export default function Header(): React.ReactElement {
  const [confirmIsOpen, setConfirmIsOpen] = useState(false);
  const [dialogIsOpen, setDialogIsOpen] = useState(false);
  const [installGuideIsOpen, setInstallGuideIsOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  const isMobile = useSyncExternalStore(
    emptySubscribe,
    () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
    () => false,
  );
  const isIOS = useSyncExternalStore(
    emptySubscribe,
    () => /iPhone|iPad|iPod/i.test(navigator.userAgent),
    () => false,
  );
  const isStandalone = useSyncExternalStore(
    emptySubscribe,
    () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone),
    () => false,
  );

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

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

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setInstallGuideIsOpen(true);
    }
  };

  const showInstallButton = isMobile && !isStandalone && !isInstalled;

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
          {showInstallButton && (
            <li>
              <button onClick={handleInstallClick}>インストール</button>
            </li>
          )}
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
      <Dialog isOpen={installGuideIsOpen} close={() => setInstallGuideIsOpen(false)}>
        <div className="text-black">
          <h2 className="text-lg font-bold mb-2">アプリのインストール方法</h2>
          <p className="text-sm mb-4">
            {isIOS
              ? 'Safari の画面下部（または上部）にある共有ボタンから「ホーム画面に追加」を選択してください。'
              : 'ブラウザのメニューから「ホーム画面に追加」または「アプリをインストール」を選択してください。'}
          </p>
          <div className="flex justify-end">
            <button className="btn btn-primary btn-sm" onClick={() => setInstallGuideIsOpen(false)}>
              閉じる
            </button>
          </div>
        </div>
      </Dialog>
    </header>
  );
}
