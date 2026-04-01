import { useState } from "react";
import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

interface PaymentMethod {
    name: string;
    img: string;
    address: string;
}

interface InvestmentPlan {
    name: string;
    minAmount: number;
    maxAmount: number | null;
    target: string;
    interestPercentage: number;
    example?: string;
}

const Bitcoin = () => {
    const navigate = useNavigate();
    const [amount, setAmount] = useState<string>('');
    const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
    const [selectedPlan, setSelectedPlan] = useState<InvestmentPlan | null>(null);

    const paymentMethods: PaymentMethod[] = [
        { name: 'BITCOIN', img: '/bit.png', address: 'bc1q78xhnpeummjjpcyl3vsp8kcwxk2aq697yp27gg' },
        { name: 'ETHERIUM', img: '/dogecoin.jpeg', address: '0x17F2Eb8135973bF0AAAa2D686283204a60f6eCd2' },
    ];

    const plans: InvestmentPlan[] = [
        { name: 'Beginner', minAmount: 1000, maxAmount: 9999, target: '10-20% weekly', interestPercentage: 10, example: '$1,000 -> $100-$200 weekly' },
        { name: 'Gold', minAmount: 10000, maxAmount: 49999, target: '15-25% weekly', interestPercentage: 15 },
        { name: 'Diamond', minAmount: 50000, maxAmount: 99999, target: '30-45% monthly', interestPercentage: 30 },
        { name: 'Retirement', minAmount: 100000, maxAmount: null, target: '60-80% every 2 months', interestPercentage: 60 }
    ];

    const formatAmount = (value: number) => value.toLocaleString('en-US');
    const getRangeLabel = (plan: InvestmentPlan) => (
        plan.maxAmount !== null
            ? `$${formatAmount(plan.minAmount)} - $${formatAmount(plan.maxAmount)}`
            : `$${formatAmount(plan.minAmount)}+`
    );

    const handlePaymentMethodClick = (method: PaymentMethod) => {
        setSelectedMethod(method);
        toast.success(`${method.name} is selected`);
    };

    const handlePlanClick = (plan: InvestmentPlan) => {
        setSelectedPlan(plan);
        toast.success(`${plan.name} is selected`);
    };

    const handleProceedClick = () => {
        if (selectedPlan && amount) {
            const amountValue = parseFloat(amount);
            const isBelowMin = amountValue < selectedPlan.minAmount;
            const isAboveMax = selectedPlan.maxAmount !== null && amountValue > selectedPlan.maxAmount;
            if (isBelowMin || isAboveMax) {
                const rangeText = selectedPlan.maxAmount !== null
                    ? `between $${formatAmount(selectedPlan.minAmount)} and $${formatAmount(selectedPlan.maxAmount)}`
                    : `of at least $${formatAmount(selectedPlan.minAmount)}`;
                toast.error(`Please enter an amount ${rangeText} for the ${selectedPlan.name} plan.`);
                return;
            }
        }

        if (selectedMethod && selectedPlan && amount) {
            navigate('/dashboard/deposit-details', {
                state: {
                    method: selectedMethod,
                    plan: selectedPlan,
                    amount
                }
            });
        } else {
            alert('Please select a plan, a payment method, and enter an amount.');
        }
    };


    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[1100px] px-6 py-8 flex flex-col gap-6">
                <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <BsArrowLeftShort />
                    <p>Deposit</p>
                </span>
                <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Bitcoin Plans</p>
                <p className="w-full md:w-[70%] leading-normal text-[#9DB0C3]">
                    Based on trading Bitcoin. Choose a plan below. Tax and related fees have been added to the minimum investment amount.
                </p>

                <div className="w-full md:w-[70%] rounded-[16px] flex flex-col bg-[#111A23] border border-[#263342] gap-6 p-6">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#9DB0C3]">Select Plan</p>
                    <div className="w-full flex flex-col gap-4">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`w-full border border-[#263342] rounded-[12px] p-4 flex flex-col gap-2 cursor-pointer transition-colors ${selectedPlan?.name === plan?.name ? 'border-[#CFA85A] bg-[#0F1720]' : 'hover:bg-[#0F1720]/60'}`}
                                onClick={() => handlePlanClick(plan)}
                            >
                                <span className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="plan"
                                        checked={selectedPlan?.name === plan.name}
                                        readOnly
                                    />
                                    <p className="text-[#F7F3EA]">{plan.name}</p>
                                </span>
                                <p className="text-sm text-[#9DB0C3]">
                                    Target Return {plan.target}
                                    <br /> Range {getRangeLabel(plan)}
                                    {plan.example ? <><br /> Example {plan.example}</> : null}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Enter Amount</label>
                        <input
                            type="number"
                            placeholder="Enter Amount"
                            className="w-full md:w-[80%] h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>

                    <div className="w-full flex flex-col gap-3">
                        <p className="text-sm text-[#9DB0C3]">Choose Payment Method</p>
                        <div className="w-full flex flex-wrap gap-3">
                            {paymentMethods.map((method) => (
                                <span
                                    key={method.name}
                                    className={`w-[200px] max-[650px]:w-full h-[70px] flex items-center justify-between px-4 bg-[#0F1720] border border-[#263342] rounded-[12px] cursor-pointer transition-colors ${selectedMethod?.name === method.name ? 'border-[#1F6B5B]' : 'hover:border-[#3A4B60]'}`}
                                    onClick={() => handlePaymentMethodClick(method)}
                                >
                                    <p className="text-[#F7F3EA]">{method.name}</p>
                                    <input
                                        type="checkbox"
                                        checked={selectedMethod?.name === method.name}
                                        readOnly
                                    />
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="w-full">
                        <button
                            className="w-full md:w-[60%] h-[48px] text-[#0B1118] rounded-[999px] bg-[#CFA85A] hover:bg-[#B68F48] transition-colors"
                            onClick={handleProceedClick}
                        >
                            Proceed to Payment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Bitcoin;
