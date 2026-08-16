import Dialog from '@/components/dialog';

type Props = {
  isOpen: boolean;
  message: string;
  handleButton: (isOk: boolean) => void;
};

export default function ConfirmDialog({
  isOpen,
  message,
  handleButton,
}: Props): React.ReactElement {
  return (
    <Dialog isOpen={isOpen} close={() => handleButton(false)}>
      <div className="h-[80vh] w-[80vw] left-[10vw] top-[10vh] text-black bg-white overflow-y-auto">
        <h1 className="text-center">確認</h1>
        <section>
          <p>{message}</p>
          <button className="btn" onClick={() => handleButton(true)}>
            はい
          </button>
          <button className="btn" onClick={() => handleButton(false)}>
            いいえ
          </button>
        </section>
      </div>
    </Dialog>
  );
}
