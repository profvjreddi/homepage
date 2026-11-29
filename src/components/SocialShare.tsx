import { useState } from 'react';
import { Twitter, Linkedin, Link as LinkIcon, Check } from 'lucide-react';

interface SocialShareProps {
  title: string;
  url: string;
  excerpt: string;
}

function SocialShare({ title, url, excerpt }: SocialShareProps) {
  const [isCopied, setIsCopied] = useState(false);
  const fullUrl = `https://vijay.seas.harvard.edu${url}`;

  const handleTwitterShare = () => {
    const text = `${title}\n\n${excerpt}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(fullUrl)}`;
    window.open(twitterUrl, '_blank', 'width=550,height=420');
  };

  const handleLinkedInShare = () => {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`;
    window.open(linkedInUrl, '_blank', 'width=550,height=420');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
    }
  };

  return (
    <div className="border-t border-b border-gray-200 py-6 my-8">
      <div className="flex items-center justify-end gap-4 flex-wrap">
        {/* Share Buttons */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 mr-2">Share:</span>
          
          <button
            onClick={handleTwitterShare}
            className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-[#1DA1F2] hover:text-white transition-colors duration-200"
            aria-label="Share on Twitter"
            title="Share on Twitter"
          >
            <Twitter className="w-5 h-5" />
          </button>

          <button
            onClick={handleLinkedInShare}
            className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-[#0077B5] hover:text-white transition-colors duration-200"
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </button>

          <button
            onClick={handleCopyLink}
            className={`p-2 rounded-full transition-colors duration-200 ${
              isCopied
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            aria-label="Copy link"
            title={isCopied ? 'Link copied!' : 'Copy link'}
          >
            {isCopied ? (
              <Check className="w-5 h-5" />
            ) : (
              <LinkIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SocialShare;

