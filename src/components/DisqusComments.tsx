import { DiscussionEmbed } from 'disqus-react';
import { useTheme } from '../utils/theme';

interface DisqusCommentsProps {
  slug: string;
  title: string;
}

const DISQUS_SHORTNAME = 'harvard-homepage-blog';

function DisqusComments({ slug, title }: DisqusCommentsProps) {
  // Disqus picks light or dark from the page's text color when it loads, so
  // reload it when the theme changes; otherwise its text keeps the old colors
  // and goes dark on dark. A comment being typed during a switch is lost.
  const theme = useTheme();
  const disqusConfig = {
    url: `https://vijay.seas.harvard.edu/blog/${slug}`,
    identifier: slug,
    title: title,
  };

  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Comments</h2>
      <DiscussionEmbed
        key={theme}
        shortname={DISQUS_SHORTNAME}
        config={disqusConfig}
      />
    </div>
  );
}

export default DisqusComments;
