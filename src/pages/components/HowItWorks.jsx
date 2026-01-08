import HowItWorksCard from "./HowItWorksCard";

const steps = [
  {
    id: 1,
    img: "/images/howitworks1.png",
    title: "Install the App",
    desc: "Download the mobile app from your app store.",
  },
  {
    id: 2,
    img: "/images/howitworks2.png",
    title: "Sign Up / Log In",
    desc: "Create an account or log in to continue.",
    className: "lg:top-[60%]",
  },
  {
    id: 3,
    img: "/images/howitworks3.png",
    title: "Enter Details",
    desc: "Select pickup, drop, and duration.",
  },
  {
    id: 4,
    img: "/images/howitworks4.png",
    title: "Book Instantly",
    desc: "Browse nearby drivers and book instantly.",
    className: "lg:translate-y-32",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="lg:mb-28 lg:pb-20 bg-white mt-5">
      <div className="fullbody max-w-7xl mx-auto px-4 text-center">

        <h2 className="text-4xl font-bold mb-2">How It Works</h2>
        <p className="text-gray-500 lg:mb-20 sm:mb-5">
          Booking a driver with Cab Buddy is simple and straightforward.
        </p>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {steps.map((step) => (
            <HowItWorksCard key={step.id} {...step} />
          ))}

          {/* Connector Lines */}
          <img
            src="/images/Connectorline.png"
            className="hidden lg:block absolute left-[10%] top-[-25%]"
            alt=""
          />
          <img
            src="/images/Connectorline1.png"
            className="hidden lg:block absolute left-[62%] top-[-25%]"
            alt=""
          />
          <img
            src="/images/Connectorline2.png"
            className="hidden lg:block absolute left-[37%] top-[98%]"
            alt=""
          />
        </div>
      </div>
    </section>
  );
}
