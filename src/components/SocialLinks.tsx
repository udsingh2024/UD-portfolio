import { ArrowUpRight, Code2 } from 'lucide-react';
import { siteConfig, type SocialLinkConfig } from '../data/siteConfig';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface SocialLinksProps {
  variant?: 'light' | 'blue';
}

function getIcon(id: SocialLinkConfig['id']) {
  switch (id) {
    case 'github':
      return GitHubIcon;
    case 'linkedin':
      return LinkedInIcon;
    case 'leetcode':
      return Code2;
  }
}

export function SocialLinks({ variant = 'light' }: SocialLinksProps) {
  const isBlue = variant === 'blue';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {siteConfig.socials.map((social) => {
        const Icon = getIcon(social.id);
        if (!social.url) return null;

        return (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group dj-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#111111] ${
              isBlue ? 'bg-white hover:bg-[#9CEE2E]' : 'bg-white hover:bg-[#F4F5F7]'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{social.label}</span>
            <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        );
      })}
    </div>
  );
}
