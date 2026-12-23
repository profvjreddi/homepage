import { PROFILE_LINKS } from '../data/profileLinks';

/** Links to the profiles listed in data/profileLinks, each an icon with its name. */
function ProfileLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Profiles elsewhere">
      {PROFILE_LINKS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-surface text-sm font-medium text-gray-700 hover:text-crimson hover:border-gray-300 transition-colors"
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default ProfileLinks;
