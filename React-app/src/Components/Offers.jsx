import React from "react";

const plans = [
  {
    title: "Free Plan",
    price: "$0/mo",
    features: ["Basic Access", "Limited Features", "Community Support"],
    buttonText: "Get Started",
    bgClass: "bg-gray-800",
    textColor: "text-white",
  },
  {
    title: "Pro Plan",
    price: "$15/mo",
    oldPrice: "$39/mo",
    features: ["Full Access", "Priority Support", "Advanced Tools"],
    buttonText: "Go Pro",
    bgClass: "bg-gradient-to-br from-blue-600 to-purple-600",
    textColor: "text-white",
  },
  {
    title: "Business Plan",
    price: "$49/mo",
    oldPrice: "$79/mo",
    features: ["All Features", "Dedicated Support", "Advanced Analytics"],
    buttonText: "Upgrade Now",
    bgClass: "bg-gradient-to-br from-green-600 to-teal-500",
    textColor: "text-white",
  },
];

const PlansSection = () => {
  return (
    <section className="bg-black py-16 px-4">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Choose Your Plan
        </h2>
        <p className="text-gray-300 mt-2">
          Pick the best plan that fits your needs
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-2xl p-8 flex flex-col justify-between ${plan.bgClass}`}
          >
            <div>
              <h3 className={`text-2xl font-semibold mb-4 ${plan.textColor}`}>
                {plan.title}
              </h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className={`text-4xl font-bold ${plan.textColor}`}>
                  {plan.price}
                </span>
                {plan.oldPrice && (
                  <span className="text-gray-300 line-through">{plan.oldPrice}</span>
                )}
              </div>
              <ul className="mb-6 text-gray-200 space-y-2">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-green-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#"
              className="mt-auto block text-center px-6 py-3 rounded-full bg-white text-black font-semibold hover:opacity-90 transition"
            >
              {plan.buttonText}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PlansSection;
