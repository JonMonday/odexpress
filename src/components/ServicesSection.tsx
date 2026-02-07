import { ChevronRight } from 'lucide-react';

const services = [
    {
        title: "Pickup / Drop-Off",
        description: "$45.56",
        category: "Logistics",
    },
    {
        title: "Home Delivery",
        description: "$65.23",
        category: "Convenience",
    },
    {
        title: "Personal errands",
        description: "$25.56",
        category: "Support",
    },
    {
        title: "Corporate Delivery",
        description: "$65.45",
        category: "Business",
    }
];

export default function ServicesSection() {
    return (
        <section className="px-6 py-16 bg-muted">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-4">
                        <p className="text-primary font-bold">Category</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
                            Enjoy The Best <span className="text-primary italic">Services</span> And Get<br />Your Packages Delivered
                        </h2>
                    </div>

                    <div className="flex gap-4 p-1 bg-white rounded-full shadow-sm">
                        <button className="px-6 py-2 bg-primary text-white rounded-full font-bold text-sm">Services</button>
                        <button className="px-6 py-2 text-gray-500 rounded-full font-bold text-sm hover:bg-muted transition-colors">Pricing</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-lg shadow-gray-200/50 hover:-translate-y-2 transition-transform h-full flex flex-col">
                            <div className="aspect-video bg-gray-100 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                                <span className="text-4xl font-bold text-primary opacity-20 group-hover:scale-125 transition-transform">OD</span>
                            </div>

                            <div className="p-6 md:p-8 flex flex-col flex-1 gap-4">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-lg md:text-xl font-extrabold text-secondary leading-tight">{service.title}</h3>
                                    <span className="text-primary font-bold">{service.description}</span>
                                </div>

                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{service.category}</span>
                                    <button className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-orange-600 transition-colors shadow-lg shadow-primary/20">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
