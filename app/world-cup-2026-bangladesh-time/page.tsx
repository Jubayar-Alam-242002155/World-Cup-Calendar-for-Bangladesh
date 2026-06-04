import HomePage from '../../src/components/HomePage';
import { homepageJsonLd } from '../../src/lib/schema';

export default function CalendarAliasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }} />
      <HomePage />
    </>
  );
}
