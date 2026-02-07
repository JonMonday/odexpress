import { Truck, Shield, Clock, Map } from 'lucide-react';

const features = [
    {
        icon: <Clock className="w-6 h-6 text-primary" />,
        title: "Express Delivery",
        description: "Get your packages delivered within hours with our priority Gambian network."
    },
    {
        icon: <Shield className="w-6 h-6 text-primary" />,
        title: "Protected Goods",
        description: "We handle your items with extreme care, ensuring they arrive in perfect condition."
    },
    {
        icon: <Map className="w-6 h-6 text-primary" />,
        title: "Live Tracking",
        description: "Monitor your delivery in real-time from pickup to doorstep across all regions."
    },
    {
        icon: <Truck className="w-6 h-6 text-primary" />,
        title: "Fleet Variety",
        description: "From motorbikes to heavy trucks, we have the right vehicle for every load size."
    }
];

export default function Features() {
    return (
        <section className="px-6 py-24  border-y border-gray-50 bg-white/95">
            <div className=" max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                <div className="lg:col-span-1 space-y-4">
                    <span className="text-primary font-bold tracking-widest text-xs uppercase">/ our perks /</span>
                    <h2 className="text-4xl font-bold text-secondary leading-tight">
                        Why Choose OD Express?
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        We are transforming logistics in The Gambia with technology and speed.
                    </p>
                </div>

                <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-12">
                    {features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="space-y-6 group">
                            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                {feature.icon}
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-lg font-bold text-secondary">{feature.title}</h3>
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
