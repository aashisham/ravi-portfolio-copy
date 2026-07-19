import { useState } from 'react';
import { Facebook, Linkedin, Share2, Check } from 'lucide-react';
import { clsx } from 'clsx';

/** X (formerly Twitter) mark — lucide has no official X icon. */
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

interface Props {
  url: string;
  title: string;
  /** Extra classes — e.g. "justify-center" or "justify-start". */
  className?: string;
}

const BTN =
  'w-10 h-10 rounded-full bg-brand/10 text-text-body flex items-center justify-center transition-colors hover:bg-brand/20 hover:text-accent';

export function ShareButtons({ url, title, className }: Props) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;

  const networks = [
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, Icon: Facebook },
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, Icon: XIcon },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, Icon: Linkedin },
  ];

  const handleNative = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* user cancelled the share sheet — ignore */
    }
  };

  return (
    <div className={clsx('flex items-center gap-3', className)}>
      {networks.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name}`}
          title={`Share on ${name}`}
          className={BTN}
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
      <button
        type="button"
        onClick={handleNative}
        aria-label={copied ? 'Link copied' : 'Share or copy link'}
        title={copied ? 'Link copied' : 'Share or copy link'}
        className={BTN}
      >
        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
      </button>
    </div>
  );
}
