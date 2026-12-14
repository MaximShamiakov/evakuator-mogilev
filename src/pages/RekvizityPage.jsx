import Header from '../components/Header';
import Footer from '../components/Footer';
import Rekvizity from '../components/Rekvizity';

export default function RekvizityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white" id="top">
      <Header />
      <main className="flex-grow">
        <Rekvizity />
      </main>
      <Footer />
    </div>
  );
}