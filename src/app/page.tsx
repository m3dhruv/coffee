import MatchaScrollSequence from '@/components/MatchaScrollSequence';
import PageSections from '@/components/PageSections';

export const metadata = {
  title: "Dhruv's Artisan Cafe | The Perfect Pour",
  description: "Experience Dhruv's signature dirty matcha and meticulously roasted coffee.",
};

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <MatchaScrollSequence />
      <PageSections />
    </main>
  );
}
