import {motion} from "framer-motion";
import Hero from "./components/Hero";
import CTA from "./components/CTA";
import Features from "./components/Features";
import Stat from "./components/Stats";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

export default function App() {
    return(<div className="text-wrap min-h-screen justify-center bg-linear-to-b from-[#1e1e1e] to-[#bcbbbb] ">
        <Hero />
        <Features />
        <Stat />
        <Testimonial/>
        <Footer/>
    </div>);
}