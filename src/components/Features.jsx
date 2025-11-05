import FeatureCard from "./lib/FeatureCard";
export default function Features() {
    return (
        <div className="py-72">
            <div className="  max-w-5xl mx-auto text-center">
                <h2 className="text-white text-5xl font-semibold mb-10">Features</h2>
                <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeatureCard title="Fast Setup" desc="Get up and running in minutes." />
                <FeatureCard title="Clean Design" desc="No clutter. Just vibes." />
                <FeatureCard title="Secure" desc="Strong privacy & protection." />
                </div>
            </div>
        </div>
    );
}