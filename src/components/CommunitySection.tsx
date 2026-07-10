import {
  Cross,
  HeartPulse,
  Globe,
  HeartHandshake,
  Moon,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';

/**
 * Partners / collaborators shown as circular logos in the auto-scrolling
 * marquee. Placeholders for now — give an entry a `src` (uploaded or
 * external logo image) and it renders that inside the circle instead of
 * the icon.
 */
interface Partner {
  name: string;
  icon: LucideIcon;
  src?: string;
}

const PARTNERS: Partner[] = [
  { name: 'Red Cross', icon: Cross },
  { name: 'Nepal Red Cross Society', icon: HeartPulse },
  { name: 'World Health Organization', icon: Globe },
  { name: 'UNICEF', icon: HeartHandshake },
  { name: 'Red Crescent', icon: Moon },
  { name: 'Ministry of Health', icon: ShieldCheck },
  { name: 'Médecins Sans Frontières', icon: Stethoscope },
];

function LogoCircle({ partner }: { partner: Partner }) {
  return (
    <div className="flex flex-col items-center shrink-0 px-6 group/logo">
      <div className="w-20 h-20 rounded-full bg-white border border-gray-100 shadow-soft flex items-center justify-center grayscale opacity-70 transition-all duration-300 group-hover/logo:grayscale-0 group-hover/logo:opacity-100 group-hover/logo:scale-105 group-hover/logo:shadow-card group-hover/logo:ring-2 group-hover/logo:ring-brand/30">
        {partner.src ? (
          <img src={partner.src} alt={partner.name} className="w-12 h-12 object-contain" loading="lazy" />
        ) : (
          <partner.icon className="w-9 h-9 text-brand" />
        )}
      </div>
      <span className="mt-2.5 text-xs font-sans font-medium text-text-body text-center leading-tight max-w-[6.5rem] group-hover/logo:text-accent transition-colors">
        {partner.name}
      </span>
    </div>
  );
}

export function CommunitySection() {
  // Two copies make the -50% translate loop seamless.
  const loop = [...PARTNERS, ...PARTNERS];

  return (
    <section className="py-14 bg-brand/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          {/* Facebook page — cover, name & followers only (no posts) */}
          <div className="lg:col-span-1">
            <p className="text-xs uppercase tracking-widest font-sans font-semibold text-text-light mb-3 text-center lg:text-left">Connect with us</p>
            <div className="rounded-xl overflow-hidden shadow-soft bg-white max-w-[400px] mx-auto lg:mx-0">
              <iframe
                title="Mental Health Pokhara on Facebook"
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fmentalhealthpokhara&tabs=&width=400&height=170&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
                width={400}
                height={170}
                style={{ border: 'none', overflow: 'hidden' }}
                scrolling="no"
                frameBorder={0}
                allowFullScreen
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                className="w-full"
              />
            </div>
          </div>

          {/* Collaborators — circular logos, continuously rotating */}
          <div className="lg:col-span-2">
            <p className="text-xs uppercase tracking-widest font-sans font-semibold text-text-light mb-6 text-center lg:text-left">
              Worked &amp; collaborated with
            </p>
            <style>{`
              @keyframes cs-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
              .cs-marquee-track { animation: cs-marquee 30s linear infinite; }
              .cs-marquee-wrap:hover .cs-marquee-track { animation-play-state: paused; }
              @media (prefers-reduced-motion: reduce) { .cs-marquee-track { animation: none; } }
            `}</style>
            <div className="cs-marquee-wrap relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
              <div className="cs-marquee-track flex w-max">
                {loop.map((partner, i) => (
                  <LogoCircle key={`${partner.name}-${i}`} partner={partner} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
