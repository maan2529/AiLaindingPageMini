import React from 'react'

const Pricing = () => {
    const plans = [
        {
            name: "Starter",
            desc: "Perfect for individuals and small projects",
            price: "$9",
            period: "/month",
            features: [
                "10,000 words per month",
                "5 AI templates",
                "Basic grammar check",
                "Email support",
                "1 user account",
            ],
        },
        {
            name: "Pro",
            desc: "Ideal for growing businesses and teams",
            price: "$29",
            period: "/month",
            features: [
                "50,000 words per month",
                "20 AI templates",
                "Advanced grammar & style check",
                "Priority email support",
                "Up to 5 user accounts",
            ],
        },
        {
            name: "Enterprise",
            desc: "Best for large-scale content needs",
            price: "$99",
            period: "/month",
            features: [
                "Unlimited words",
                "All AI templates",
                "Full grammar & plagiarism check",
                "Dedicated account manager",
                "Unlimited user accounts",
            ],
        },
    ];
    return (
        <section className="py-16 bg-white">


            <div className="max-w-3xl mx-auto text-center px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Simple, Transparent Pricing
                </h2>
                <p className="mt-4 text-lg text-gray-700">
                    Choose the perfect plan for your needs. All plans include our core AI writing features with no hidden fees.
                </p>
            </div>
            
                 <div className="flex flex-col md:flex-row gap-8 justify-center mt-20">
                        {plans.map((plan, index) => (
                            <div
                                key={plan.name}
                                className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 flex-1 max-w-sm mx-auto ${index===1 &&"border-2 border-indigo-600 " }`}
                            >
                                <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                                <p className="text-gray-600 mt-1">{plan.desc}</p>

                                <div className="mt-4">
                                    <span className="text-4xl font-bold text-indigo-600">{plan.price}</span>
                                    <span className="text-gray-600">{plan.period}</span>
                                </div>

                                <ul className="mt-6 space-y-2 text-gray-700">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <span className="mr-2 text-indigo-500">✔</span> {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button className="mt-6 w-full px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-md transition-all duration-200">
                                    Start Free Trial
                                </button>
                            </div>
                        ))}
                    </div>
            

        </section>

    )
}

export default Pricing