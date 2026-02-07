import Image from 'next/image';

export default function GambiaMap() {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
            <div className="relative w-full h-full opacity-[0.05] grayscale contrast-125">
                <Image
                    src="/20033703-8879-4d52-a67a-d5cd8055d584.jpg"
                    alt="The Gambia Map"
                    fill
                    className="object-contain"
                    priority
                />
            </div>
        </div>
    );
}
