import Dialog from '@/components/dialog';
import licenses from '@/components/licenses.json';

type Props = {
  isOpen: boolean;
  close: () => void;
};

type LicenseInfo = {
  license: string;
  licenseText?: string;
  url?: string;
};

export default function CreditDialog({ isOpen, close }: Props): React.ReactElement {
  return (
    <Dialog isOpen={isOpen} close={close}>
      <div className="h-[80vh] w-[80vw] left-[10vw] top-[10vh] text-black bg-white overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6">Open Source Licenses</h1>

        {Object.entries(licenses as Record<string, LicenseInfo>).map(([name, info]) => (
          <section key={name} className="mb-10">
            <h2 className="text-lg font-semibold">{name}</h2>
            <p className="text-sm text-gray-500 mb-2">License: {info.license}</p>
            {info.url && (
              <a href={info.url} className="text-sm text-blue-600 underline" target="_blank">
                Repository
              </a>
            )}
            {info.licenseText && (
              <div className="w-full overflow-x-scroll">
                <pre className="mt-3 p-4 bg-gray-100 w-full text-xs">{info.licenseText}</pre>
              </div>
            )}
          </section>
        ))}
      </div>
    </Dialog>
  );
}
