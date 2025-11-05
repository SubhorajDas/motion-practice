import StatCard from "./lib/StatCard";

export default function Stat(){
    return(<section className="py-20 bg-black text-white">
  <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
    <StatCard number={10000} label="Active Users" unit="+" />
    <StatCard number={120} label="Features" unit="+" />
    <StatCard number={99} label="Uptime" unit="%" />
  </div>
</section>
)
}