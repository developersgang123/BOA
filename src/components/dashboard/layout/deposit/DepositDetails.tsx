import React, { useState } from "react";
import QRCode from "qrcode.react"; // You'll need to install this package
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDropzone } from 'react-dropzone';
import { useMutation } from "react-query";
import { completeDeposit } from "../../../../api/mutation";
import { IErrorResponse } from "../../../../interface";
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

interface LocationState {
    method: PaymentMethod;
    amount: string;
    plan: InvestmentPlan;
}

const DepositDetails: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate()
    const { method, amount, plan } = location.state as LocationState;
    const [file, setFile] = useState<File | null>(null);
    const formatAmount = (value: number) => value.toLocaleString('en-US');
    const getRangeLabel = (selectedPlan: InvestmentPlan) => (
        selectedPlan.maxAmount !== null
            ? `$${formatAmount(selectedPlan.minAmount)} - $${formatAmount(selectedPlan.maxAmount)}`
            : `$${formatAmount(selectedPlan.minAmount)}+`
    );

    // const queryClient = useQueryClient()
    const { mutate, isLoading } = useMutation(completeDeposit, {
        onSuccess: (data) => {
            // console.log(data);
            // queryClient.invalidateQueries('transactionHistory')
            // queryClient.invalidateQueries('getDepositsHistory')
            toast.dismiss(loadingToastId);
            toast.success(data?.data?.message, { style: { textAlign: 'center', width: '100%' } })
            navigate('/dashboard')
        },
        onError: (error: IErrorResponse) => {
            // console.error(error?.response?.data?.error?.message || error?.message);
            toast.dismiss(loadingToastId);
            toast.error(error?.response?.data?.error?.message || error?.message, { style: { textAlign: 'center', width: '100%' } })
        }
    });

    const handleCopyClick = () => {
        navigator.clipboard.writeText(method.address)
            .then(() => {
                toast.success('Address copied to clipboard!');
            })
            .catch(() => {
                toast.error('Failed to copy address.');
            });
    };
    const onDrop = (acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (file) {
            setFile(file);
            toast.success(`File ${file.name} selected successfully!`)
        }
    };

    const { getRootProps, getInputProps } = useDropzone({ onDrop });

    let loadingToastId: string;

    const parseInterestPercentage = (target: string) => {
        const match = target.match(/\d+(\.\d+)?/);
        return match ? Number(match[0]) : NaN;
    };

    const handleCompletePayment = () => {
        if (!file) {
            toast.error('Please upload proof of payment before completing the payment.', { style: { textAlign: 'center', width: '100%' } })
            return;
        }
        const interestPercentage = Number.isFinite(plan.interestPercentage)
            ? plan.interestPercentage
            : parseInterestPercentage(plan.target);
        if (!Number.isFinite(interestPercentage)) {
            toast.error('Unable to determine interest percentage for this plan.', { style: { textAlign: 'center', width: '100%' } })
            return;
        }
        const formData = new FormData();
        formData.append('amount', amount);
        formData.append('payment_method', method.name);
        formData.append('wallet_address', method.address);
        formData.append('payment_proof', file);
        formData.append('selected_plan', plan.name);
        formData.append('interest_percentage', interestPercentage.toString());

        loadingToastId = toast.loading('Waiting...');
        mutate(formData);
        console.log(formData);
        
    };
    return (
        <div className="w-full flex justify-center px-6 py-8">
            <div className="w-full max-w-[720px] bg-[#111A23] border border-[#263342] rounded-[20px] p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                {/* Payment Method Header */}
                <div className="flex items-center justify-between bg-[#0F1720] border border-[#263342] p-4 rounded-[12px] mb-6">
                    <span className="text-xs uppercase tracking-[0.3em] text-[#9DB0C3]">Payment Method</span>
                    <div className="flex items-center space-x-2">
                        <span className="text-sm font-semibold text-[#CFA85A]">{method.name}</span>
                    </div>
                </div>

                {/* Plan Details */}
                <div className="mb-6">
                    <h2 className="text-[#F7F3EA] font-semibold text-lg">
                        You are to make payment of <span className="text-[#CFA85A]">${amount}</span> using your selected payment method.
                    </h2>
                    <div className="mt-4">
                        <h3 className="text-[#F7F3EA] text-[18px]">Plan</h3>
                        <p className="text-sm text-[#CAD3DF]">{plan.name}</p>
                        <p className="text-[#9DB0C3] text-sm">
                           Target Return: {plan.target}
                        </p>
                        <p className="text-[#7F8B99] text-sm">
                          Range: {getRangeLabel(plan)}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-center mb-6">
                    <div className="w-full">
                        <label htmlFor="paymentAddress" className="block text-[#9DB0C3] text-sm mb-2">
                            {method.name} Address
                        </label>
                        <div className="flex items-center space-x-2">
                            <input
                                type="text"
                                id="paymentAddress"
                                readOnly
                                value={method.address}
                                className="w-full p-3 bg-[#0B1118] border border-[#263342] rounded-md focus:outline-none text-[#CAD3DF]"
                            />
                            <button
                                className="px-4 py-2 text-sm bg-[#1F6B5B] text-white rounded-md hover:bg-[#1A5B4E]"
                                onClick={handleCopyClick}
                            >
                                Copy
                            </button>
                        </div>
                        <p className="text-[#7F8B99] text-sm mt-2">Network Type: {method.name.toLowerCase()}</p>
                    </div>
                    <div className="mt-4 bg-white p-2 rounded-md">
                        <QRCode value={method.address} />
                    </div>
                </div>

                <div className="mb-6">
                    <label htmlFor="proofOfPayment" className="block text-[#9DB0C3] text-sm mb-2">
                        Upload Proof of Payment
                    </label>
                    <div
                        {...getRootProps()}
                        className="mt-2 w-full border-2 border-dashed border-[#263342] rounded-[12px] p-6 text-center text-[#9DB0C3] bg-[#0F1720] cursor-pointer"
                    >
                        <input {...getInputProps()} />
                        <p>Drag & drop proof of payment here, or click to select</p>
                    </div>
                    {file && (
                        <p className="text-[#7F8B99] text-sm mt-2">
                            {file.name}
                        </p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    className="w-full bg-[#CFA85A] text-[#0B1118] p-3 rounded-[999px] shadow-md hover:bg-[#B68F48]"
                    onClick={handleCompletePayment}
                    disabled={isLoading}
                >
                    {isLoading ? 'Processing...' : 'Complete Payment'}
                </button>
            </div>
        </div>
    );
};

export default DepositDetails;
