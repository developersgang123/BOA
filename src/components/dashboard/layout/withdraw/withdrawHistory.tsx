import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useQuery } from "react-query";
import { useEffect, useState } from "react";
import { ITransaction } from "../../../../interface";
import { getWithdrawalHistory } from "../../../../api/query";
import Table from "../../../utils/Table";

const WithdrawHistory = () => {
    const navigate = useNavigate();
    const [allTransaction, setAllTransaction] = useState<ITransaction[]>([]);

    const columns: Array<keyof typeof formattedData[0]> = [
        "Amount",
        "Payment Method",
        "Status",
        "Date",
    ];

    const { data, isLoading, isError } = useQuery(['getWithdrawalHistory'], getWithdrawalHistory, {
    });

    useEffect(() => {
        if (data?.data?.data) {
            // const reversedData = data?.data?.data?.reverse();
            setAllTransaction(data?.data?.data);
        }
    }, [data]);

    if (isLoading) {
        return <p>Loading...</p>;
    }

    if (isError) {
        return <p>An error occurred while fetching the data.</p>;
    }

    const formattedData = allTransaction.map(transaction => ({
        "Amount": transaction?.amount || "N/A",
        "Payment Method": transaction?.payment_method,
        "Status": transaction.status,
        "Date": new Date(transaction?.createdAt).toLocaleDateString()
    }));

    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[1100px] px-6 py-8 flex flex-col gap-6">
                <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <BsArrowLeftShort />
                    <p>Dashboard</p>
                </span>
                <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Withdraw History</p>
                <p className="w-full md:w-[70%] leading-normal text-[#9DB0C3]">
                    View your QuantumTrade withdrawal history here.
                </p>
                <Table columns={columns} data={formattedData} />
            </div>
        </div>
    );
};

export default WithdrawHistory;
