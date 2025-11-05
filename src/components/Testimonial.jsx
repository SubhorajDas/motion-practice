import TestimonialCard from "./lib/TestimonialCard"
export default function Testimonial() {
    return (<section className="py-40">
  <div className="max-w-5xl mx-auto text-center mb-20">
    <h2 className="text-white text-5xl font-bold">Loved by our users</h2>
  </div>

  <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
    <TestimonialCard
  name="Rahul"
  text="This product changed my workflow fr."
  img="https://randomuser.me/api/portraits/men/32.jpg"
/>

<TestimonialCard
  name="Ananya"
  text="Beautiful design & smooth experience."
  img="https://randomuser.me/api/portraits/women/44.jpg"
/>

<TestimonialCard
  name="Sameer"
  text="Genuinely made my life easier, no cap."
  img="https://randomuser.me/api/portraits/men/12.jpg"
/>

  </div>
</section>
)
}