import { Award, Clock, Palette, Shield, Star, MapPin } from "lucide-react"

const benefits = [
  {
    icon: <Star className="h-8 w-8" />,
    title: "Without Limits",
    description:
      "Change colors, add logos, names, numbers, all at no extra cost. You decide whether to buy one of our designs or create your own special design.",
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "Quality",
    description:
      "Selected technical fabrics and models designed to offer you the best experience. Each process is entrusted to the best experts in the sector.",
  },
  {
    icon: <Palette className="h-8 w-8" />,
    title: "Design",
    description:
      "With our team of designers you can realize the most unique and special ideas. Tell us your idea, we will realize it for you, with you.",
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Service",
    description:
      "Service We support you in every step, from creating the design to delivering your personalized uniforms. Our team is at your service.",
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: "Timing",
    description:
      "We are always working to reduce waiting times to a minimum. Remember that every order is made from scratch just for you.",
  },
  {
    icon: <MapPin className="h-8 w-8" />,
    title: "Made In India",
    description:
      "The production, creation and design processes are all managed in India and controlled solely by us to offer you the best service.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4">
              <div className="text-orange-500 flex-shrink-0 mt-1">{benefit.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
