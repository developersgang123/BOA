const Plans = () => {
    const planGroups = [
        {
            title: "Bitcoin Plans",
            subtitle: "Based on trading Bitcoin",
            plans: [
                { name: "Beginner", minAmount: 1000, maxAmount: 9999, target: "10-20% weekly", example: "$1,000 -> $100-$200 weekly" },
                { name: "Gold", minAmount: 10000, maxAmount: 49999, target: "15-25% weekly" },
                { name: "Diamond", minAmount: 50000, maxAmount: 99999, target: "30-45% monthly" },
                { name: "Retirement", minAmount: 100000, maxAmount: null, target: "60-80% every 2 months" },
            ],
        },
        {
            title: "Oil Plans",
            subtitle: "Based on energy trading in Crude Oil",
            plans: [
                { name: "Beginner", minAmount: 1000, maxAmount: 9999, target: "8-18% weekly", example: "$1,000 -> $80-$180 weekly" },
                { name: "Gold", minAmount: 10000, maxAmount: 49999, target: "12-22% weekly" },
                { name: "Diamond", minAmount: 50000, maxAmount: 99999, target: "25-40% monthly" },
                { name: "Retirement", minAmount: 100000, maxAmount: null, target: "50-70% every 2 months" },
            ],
        },
        {
            title: "Agriculture Plans",
            subtitle: "Based on projects in Agricultural Investment",
            plans: [
                { name: "Beginner", minAmount: 1000, maxAmount: 9999, target: "6-14% weekly" },
                { name: "Gold", minAmount: 10000, maxAmount: 49999, target: "10-18% weekly" },
                { name: "Diamond", minAmount: 50000, maxAmount: 99999, target: "20-35% monthly" },
                { name: "Retirement", minAmount: 100000, maxAmount: null, target: "40-60% every 2 months" },
            ],
        },
    ];

    const formatAmount = (value: number) => value.toLocaleString("en-US");
    const getRangeLabel = (minAmount: number, maxAmount: number | null) => (
        maxAmount !== null ? `$${formatAmount(minAmount)} - $${formatAmount(maxAmount)}` : `$${formatAmount(minAmount)}+`
    );

    return (
        <section className="w-full flex items-center justify-center bg-[#0B1118] mt-[40px]">
            <div className="w-[90%] py-[50px] flex flex-col gap-[30px]">
                <div className="flex flex-col items-center text-center gap-[10px]">
                    <p className="text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]">Plans</p>
                    <p className="text-[40px] font-semibold text-[#F7F3EA] max-[650px]:text-[30px]">
                        Choose a plan that fits your goals
                    </p>
                    <p className="text-[14px] text-[#9DB0C3] max-w-[700px]">
                        Clear ranges and target returns across Bitcoin, Oil, and Agriculture investment options.
                    </p>
                </div>

                <div className="w-full flex flex-wrap gap-[20px] justify-center">
                    {planGroups.map((group) => (
                        <div
                            key={group.title}
                            className="w-[340px] max-[650px]:w-[100%] bg-[#111A23] border border-[#263342] rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)] p-[20px] flex flex-col gap-[16px]"
                        >
                            <div className="flex flex-col gap-[4px]">
                                <p className="text-[12px] uppercase tracking-widest text-[#7F8B99]">{group.title}</p>
                                <p className="text-[16px] text-[#F7F3EA]">{group.subtitle}</p>
                            </div>

                            <div className="flex flex-col gap-[12px]">
                                {group.plans.map((plan) => (
                                    <div
                                        key={`${group.title}-${plan.name}`}
                                        className="rounded-[12px] border border-[#263342] bg-[#0F1720] p-[12px] flex flex-col gap-[6px]"
                                    >
                                        <div className="flex items-center justify-between">
                                            <p className="text-[15px] font-semibold text-[#F7F3EA]">{plan.name}</p>
                                            <p className="text-[12px] text-[#9DB0C3]">{getRangeLabel(plan.minAmount, plan.maxAmount)}</p>
                                        </div>
                                        <p className="text-[13px] text-[#CFA85A]">Target Return {plan.target}</p>
                                        {plan.example ? (
                                            <p className="text-[12px] text-[#9DB0C3]">Example {plan.example}</p>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Plans;
