import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Coverage from '@/components/Coverage';

export default function CoveragePage() {
    return (
        <main className="min-h-screen bg-white text-secondary">
            <Header />
            <div className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Coverage Area</h1>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                        We deliver across the length and breadth of The Gambia. Explore our primary serving areas and hubs.
                    </p>
                </div>
            </div>
            <Coverage />
            <Footer />
        </main>
    );
}
