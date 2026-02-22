import { Header } from '@/components/header';
import { CommentsSection } from '@/components/comments-section';

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <CommentsSection />
      </main>


    </div>
  );
}
