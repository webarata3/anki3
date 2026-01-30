import Dialog from '@/components/dialog';

type Props = {
  isOpen: boolean;
  close: () => void;
};

export default function CreditDialog({ isOpen, close }: Props): React.ReactElement {
  return (
    <Dialog isOpen={isOpen} close={close}>
      <div className="h-[80vh] w-[80vw] left-[10vw] top-[10vh] text-black bg-white overflow-y-auto">
        <h1 className="text-center">ライセンス</h1>
        <section>
          <h2></h2>
        </section>
      </div>
    </Dialog>
  );
}
