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
    example?: string;
}

const Oil = () => {
    const navigate = useNavigate();
    const [amount, setAmount] = useState<string>('');
    const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
    const [selectedPlan, setSelectedPlan] = useState<InvestmentPlan | null>(null);

    const paymentMethods: PaymentMethod[] = [
        { name: 'BITCOIN', img: '/bit.png', address: 'bc1q9h792w9e53tda85zzfr9qh8sdnu9q6zccptfj6' },
        { name: 'ETHERIUM', img: '/dogecoin.jpeg', address: '0x281b71C7C6AEc3447B55FA44B2cC366E6dFD369F' },
        { name: 'USDT', img: '/xrp.png', address: '0x281b71C7C6AEc3447B55FA44B2cC366E6dFD369F' },
    ];

    const plans: InvestmentPlan[] = [
        { name: 'Beginner', minAmount: 1000, maxAmount: 9999, target: '8-18% weekly', example: '$1,000 -> $80-$180 weekly' },
        { name: 'Gold', minAmount: 10000, maxAmount: 49999, target: '12-22% weekly' },
        { name: 'Diamond', minAmount: 50000, maxAmount: 99999, target: '25-40% monthly' },
        { name: 'Retirement', minAmount: 100000, maxAmount: null, target: '50-70% every 2 months' }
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
        <div className="w-full flex items-center justify-center mt-[30px]">
            <div className="w-[90%] flex flex-col gap-[20px]">
                <span className="w-[100%] flex items-center cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <BsArrowLeftShort />
                    <p>Deposit</p>
                </span>
                <p className="text-[32px] text-[#364a63]">Oil Plans</p>
                <p className="w-[60%] leading-normal text-[#8492A6] max-[650px]:w-[100%]">
                    Based on energy trading in Crude Oil. You can choose to invest in any plan. Kindly note that tax and all related fees have been
                    added automatically to the minimum investment amount. You do not have to bother about paying them separately.
                </p>

                <div className="w-[50%] rounded-[8px] flex flex-col bg-white justify-center gap-[20px] max-[650px]:w-[100%] p-[20px]">
                    <p>Select Plan:</p>
                    <div className="w-[100%] flex flex-col gap-[25px]">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`w-full border-b border-b-[lightgrey] flex flex-col gap-[20px] ${selectedPlan?.name === plan?.name ? 'border-2 border-[#6E00FF]' : ''}`}
                                onClick={() => handlePlanClick(plan)}
                            >
                                <span className="flex items-center gap-[5px]">
                                    <input
                                        type="radio"
                                        name="plan"
                                        checked={selectedPlan?.name === plan.name}
                                        readOnly
                                    />
                                    <p className="text-[#8492a6]">{plan.name}</p>
                                </span>
                                <p className="text-[12px] text-[#8492a6]">
                                    Target Return {plan.target}
                                    <br /> Range {getRangeLabel(plan)}
                                    {plan.example ? <><br /> Example {plan.example}</> : null}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="w-[100%] mt-[30px] flex flex-col gap-[10px]">
                        <label>Enter Amount</label>
                        <input
                            type="number"
                            placeholder="Enter Amount"
                            className="w-[80%] h-[50px] border border-[lightgray] p-[10px] rounded-[6px] outline-none max-[650px]:w-[100%]"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>

                    <div className="w-[100%] flex flex-col gap-[20px]">
                        <p>Choose Payment Method from the list below</p>
                        <div className="w-full flex flex-wrap gap-[10px]">
                            {paymentMethods.map((method) => (
                                <span
                                    key={method.name}
                                    className={`w-[200px] h-[80px] max-[650px]:w-[100%] flex items-center justify-center gap-[30px] bg-white shadow-lg rounded-[8px] cursor-pointer ${selectedMethod?.name === method.name ? 'border-2 border-green-500' : ''}`}
                                    onClick={() => handlePaymentMethodClick(method)}
                                >
                                    <p>{method.name}</p>
                                    <input
                                        type="checkbox"
                                        checked={selectedMethod?.name === method.name}
                                        readOnly
                                    />
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="w-[100%]">
                        <button
                            className="w-[60%] max-[650px]:w-[100%] h-[50px] text-white rounded-[8px] bg-[#6E00FF]"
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

export default Oil;
