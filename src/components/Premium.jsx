
const Premium = () => {

    const handleBuyMembership = (membershipType) => {
        console.log("Selected membership:", membershipType);

        // Razorpay integration will be added here
    };

    return (
        <div className="min-h-screen bg-base-200 px-4 py-12">

            {/* Heading Section */}

            <div className="text-center max-w-2xl mx-auto mb-12">

                <div className="badge badge-primary badge-outline p-4 mb-5">
                    ✦ DEVSANG PREMIUM
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Connect more. Grow together.
                </h1>

                <p className="text-base-content/60 text-lg">
                    Upgrade your developer networking experience
                    and unlock exclusive benefits with Devsang Premium.
                </p>

            </div>

            {/* Membership Plans */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

                {/* Gold Membership */}

                <div className="card bg-base-100 border border-base-300 shadow-xl">

                    <div className="card-body p-6 md:p-8">

                        <div className="text-4xl mb-3">
                            ⚡
                        </div>

                        <h2 className="text-3xl font-bold text-yellow-500">
                            Gold
                        </h2>

                        <p className="text-base-content/60">
                            Expand your developer network.
                        </p>

                        <div className="flex items-baseline gap-2 my-5">

                            <span className="text-5xl font-bold">
                                ₹299
                            </span>

                            <span className="text-base-content/60">
                                / 3 months
                            </span>

                        </div>

                        <div className="divider my-0"></div>

                        <ul className="space-y-4 my-6">

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                100 connection requests per day
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Gold profile badge
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Advanced developer filters
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Unlimited conversations
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                See received interests
                            </li>

                        </ul>

                        <button
                            className="btn btn-outline w-full mt-auto"
                            onClick={() => handleBuyMembership("gold")}
                        >
                            Choose Gold
                        </button>

                        <p className="text-center text-xs text-base-content/50 mt-3">
                            One-time payment · No auto-renewal
                        </p>

                    </div>

                </div>

                {/* Premium Membership */}

                <div className="card bg-base-100 border-2 border-primary shadow-xl relative">

                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">

                        <div className="badge badge-primary p-4 font-semibold whitespace-nowrap">
                            MOST POPULAR
                        </div>

                    </div>

                    <div className="card-body p-6 md:p-8">

                        <div className="text-4xl mb-3">
                            👑
                        </div>

                        <h2 className="text-3xl font-bold text-primary">
                            Premium
                        </h2>

                        <p className="text-base-content/60">
                            Unlock your full networking potential.
                        </p>

                        <div className="flex items-baseline gap-2 my-5">

                            <span className="text-5xl font-bold">
                                ₹699
                            </span>

                            <span className="text-base-content/60">
                                / 6 months
                            </span>

                        </div>

                        <div className="divider my-0"></div>

                        <ul className="space-y-4 my-6">

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Unlimited connection requests
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Premium profile badge
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Advanced developer filters
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Priority profile visibility
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="text-success">✓</span>
                                Everything included in Gold
                            </li>

                        </ul>

                        <button
                            className="btn btn-primary w-full mt-auto"
                            onClick={() => handleBuyMembership("premium")}
                        >
                            Choose Premium
                        </button>

                        <p className="text-center text-xs text-base-content/50 mt-3">
                            One-time payment · No auto-renewal
                        </p>

                    </div>

                </div>

            </div>

            {/* Secure Payment Section */}

            <div className="text-center mt-10">

                <p className="text-sm text-base-content/60">
                    🔒 Secure payments powered by
                </p>

                <h3 className="text-2xl font-bold italic text-blue-500 mt-2">
                    Razorpay
                </h3>

                <div className="flex flex-wrap justify-center gap-3 mt-4">

                    <span className="badge badge-outline p-3">
                        UPI
                    </span>

                    <span className="badge badge-outline p-3">
                        Credit Card
                    </span>

                    <span className="badge badge-outline p-3">
                        Debit Card
                    </span>

                    <span className="badge badge-outline p-3">
                        Net Banking
                    </span>

                </div>

            </div>

            {/* FAQ Section */}

            <div className="max-w-4xl mx-auto mt-16">

                <h2 className="text-3xl font-bold text-center mb-8">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-3">

                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">

                        <input type="radio" name="premium-faq" />

                        <div className="collapse-title font-medium">
                            Will my membership renew automatically?
                        </div>

                        <div className="collapse-content text-base-content/60">
                            No. Both membership plans are one-time
                            payments with fixed validity periods.
                        </div>

                    </div>

                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">

                        <input type="radio" name="premium-faq" />

                        <div className="collapse-title font-medium">
                            Can I use Devsang without a membership?
                        </div>

                        <div className="collapse-content text-base-content/60">
                            Yes. Devsang's basic networking features
                            remain available to free users.
                        </div>

                    </div>

                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">

                        <input type="radio" name="premium-faq" />

                        <div className="collapse-title font-medium">
                            When will my membership become active?
                        </div>

                        <div className="collapse-content text-base-content/60">
                            Your membership will become active after
                            your payment has been successfully verified.
                        </div>

                    </div>

                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">

                        <input type="radio" name="premium-faq" />

                        <div className="collapse-title font-medium">
                            What happens when my membership expires?
                        </div>

                        <div className="collapse-content text-base-content/60">
                            Your account will return to the free plan.
                            You will retain your existing profile and connections.
                        </div>

                    </div>

                </div>

            </div>

            {/* Footer Message */}

            <div className="text-center mt-12 text-sm text-base-content/50">
                Built for developers, by developers. ❤️
            </div>

        </div>
    );
};

export default Premium;
