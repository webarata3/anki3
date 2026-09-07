import { FaXTwitter } from 'react-icons/fa6';

export default function Footer(): React.ReactElement {
  return (
    <footer className="fixed bottom-0 left-0 w-full pt-2 px-2 bg-white z-30 flex pb-[env(safe-area-inset-bottom)]">
      <h2 className="flex-1">©2026 webarata3</h2>
      <p>
        <a href="https://twitter.com/webarata3" target="_blank" className="mr-1">
          <FaXTwitter />
        </a>
      </p>
    </footer>
  );
}
