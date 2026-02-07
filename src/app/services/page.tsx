import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Truck, Home, User, Building, Pill, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
    {
        icon: <Truck className="w-6 h-6 text-primary" />,
        title: "Pickup / Drop-Off",
        description: "Effortless logistics for your packages across The Gambia."
    },
    {
        icon: <Home className="w-6 h-6 text-primary" />,
        title: "Home Delivery",
        description: "Bringing groceries and daily essentials to your doorstep."
    },
    {
        icon: <User className="w-6 h-6 text-primary" />,
        title: "Personal Errands",
        description: "Trusted riders to handle your bill payments and shopping."
    },
    {
        icon: <Building className="w-6 h-6 text-primary" />,
        title: "Corporate Delivery",
        description: "Documents and office supplies for your business."
    },
    {
        icon: <Pill className="w-6 h-6 text-primary" />,
        title: "Food & Drugs",
        description: "Express delivery for meals and essential medications."
    }
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-white text-secondary">
            <Header />

            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="mb-20 space-y-4">
                    <h1 className="text-5xl font-bold tracking-tight">Our Services</h1>
                    <p className="text-gray-500 text-xl max-w-2xl">
                        Simple and reliable logistics solutions tailored for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {services.map((service, index) => (
                        <div key={index} className="space-y-6">
                            <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-xl">
                                {service.icon}
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold">{service.title}</h3>
                                <p className="text-gray-500 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
                                Get started <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-24 px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold">Ready to ship?</h2>
                        <p className="text-gray-500">Contact us today for a quick quote.</p>
                    </div>
                    <Link href="/contact" className="px-10 py-4 bg-secondary text-white rounded-full font-bold hover:bg-black transition-all">
                        Contact Support
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
