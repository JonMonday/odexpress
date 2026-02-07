import { Truck, Shield, Clock, Map } from 'lucide-react';

const features = [
    {
        icon: <Clock className="w-6 h-6 text-secondary" />,
        title: "Express Delivery",
        description: "Get your packages delivered within hours with our priority Gambian network."
    },
    {
        icon: <Shield className="w-6 h-6 text-secondary" />,
        title: "Protected Goods",
        description: "We handle your items with extreme care, ensuring they arrive in perfect condition."
    },
    {
        icon: <Map className="w-6 h-6 text-secondary" />,
        title: "Live Tracking",
        description: "Monitor your delivery in real-time from pickup to doorstep across all regions."
    },
    {
        icon: <Truck className="w-6 h-6 text-secondary" />,
        title: "Fleet Variety",
        description: "From motorbikes to heavy trucks, we have the right vehicle for every load size."
    }
];

export default function Features() {
    return (
        <section className="px-4 py-16 md:px-6 md:py-24 bg-white/95">
            <div className="max-w-7xl mx-auto flex flex-col gap-10 md:gap-16">
                <div className="lg:col-span-1 space-y-4">
                    <span className="text-primary font-bold tracking-widest text-xs uppercase">our perks </span>
                    <h2 className="text-6xl font-bold text-secondary leading-tight">
                        Why Choose OD Express?
                    </h2>
                    <p className="text-gray-500 text-lg leading-relaxed">
                        We are transforming logistics in The Gambia with technology and speed.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                    {features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="space-y-6 group bg-[#E8E8E8] rounded-xl p-6 border border-gray-100">
                            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center transition-colors">
                                {feature.icon}
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-3xl font-bold text-secondary">{feature.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
