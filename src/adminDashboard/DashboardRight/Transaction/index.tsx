import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { getAllAdminTransaction } from "../../../api/query";
import { confirmTransaction } from "../../../api/mutation";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { IAllTransaction, IErrorResponse } from "../../../interface";

const AdminTransactionHistory = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [allTransaction, setAllTransaction] = useState<IAllTransaction[]>([]);
    const [loadingTransactionId, setLoadingTransactionId] = useState<string | null>(null); // Track loading state for each transaction

    const { data, isLoading, isError } = useQuery(["getAllAdminTransaction"], getAllAdminTransaction, {
        onError: (err: IErrorResponse) => {
            if (err?.response?.status === 401) {
                navigate("/admin-login");
                toast.error(err?.response?.data?.message);
            }
        }
    });

    const { mutate } = useMutation(confirmTransaction, {
        onSuccess: (data) => {
            toast.success(data?.data?.message);
            setLoadingTransactionId(null);
            queryClient.invalidateQueries(["getAllAdminTransaction"]);
        },
        onError: (error: IErrorResponse) => {
            toast.error(error?.response?.data?.message);
            setLoadingTransactionId(null);
        },
    });

    useEffect(() => {
        if (data?.data?.data) {
            setAllTransaction(data.data.data);
        }
    }, [data]);

    const handleConfirm = (transactionId: string) => {
        setLoadingTransactionId(transactionId);
        mutate(transactionId);
    };

    const formatAmount = (value: number | string) => {
        const numeric = typeof value === "string" ? Number(value) : value;
        if (Number.isNaN(numeric)) return value;
        return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(numeric);
    };

    const statusStyles: Record<string, string> = {
        completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
        pending: "border-amber-200 bg-amber-50 text-amber-700",
        failed: "border-rose-200 bg-rose-50 text-rose-700",
    };

    const getStatusClass = (status?: string) => {
        const key = status?.toLowerCase() || "";
        return statusStyles[key] || "border-slate-200 bg-slate-50 text-slate-600";
    };

    if (isLoading) {
        return (
            <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">
                Loading transactions...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex h-full w-full items-center justify-center text-sm text-rose-500">
                An error occurred while fetching the data.
            </div>
        );
    }

    return (
        <div className="h-full w-full px-6 py-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Admin</p>
                    <h1 className="mt-2 text-2xl font-semibold text-slate-900">Transactions</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Confirm deposits, review status, and keep cashflow clean.
                    </p>
                </div>
                <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-indigo-500" />
                    {allTransaction.length} total transactions
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                <div className="border-b border-slate-200 px-6 py-4">
                    <p className="text-sm font-semibold text-slate-700">Recent transactions</p>
                    <p className="text-xs text-slate-500">Confirm pending deposits with one click.</p>
                </div>

                {allTransaction.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                            <span className="text-xl">◎</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-700">No transactions found</p>
                        <p className="text-xs text-slate-500">New deposits will appear here.</p>
                    </div>
                ) : (
                    <>
                        <div className="hidden sm:block overflow-x-auto">
                            <table className="min-w-[900px] w-full text-sm">
                            <thead className="bg-slate-50 text-[11px] uppercase tracking-[0.3em] text-slate-500">
                                <tr>
                                    <th className="px-6 py-4 text-left font-medium">Amount</th>
                                    <th className="px-6 py-4 text-left font-medium">Status</th>
                                    <th className="px-6 py-4 text-left font-medium">Date</th>
                                    <th className="px-6 py-4 text-left font-medium">Method</th>
                                    <th className="px-6 py-4 text-left font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allTransaction.map((transaction: IAllTransaction) => (
                                    <tr key={transaction._id} className="border-t border-slate-100 hover:bg-slate-50">
                                        <td className="px-6 py-4 font-semibold text-slate-900">
                                            {formatAmount(transaction.withdrawable_balance)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getStatusClass(
                                                    transaction.status
                                                )}`}
                                            >
                                                {transaction.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">
                                            {new Date(transaction.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{transaction.payment_method}</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleConfirm(transaction._id)}
                                                disabled={
                                                    transaction.status === "completed" ||
                                                    loadingTransactionId === transaction._id
                                                }
                                                className="rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {loadingTransactionId === transaction._id
                                                    ? "Processing..."
                                                    : transaction.status === "completed"
                                                        ? "Payment confirmed"
                                                        : "Confirm"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            </table>
                        </div>
                        <div className="sm:hidden divide-y divide-slate-100">
                            {allTransaction.map((transaction: IAllTransaction) => (
                                <div key={transaction._id} className="px-5 py-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">
                                                {formatAmount(transaction.withdrawable_balance)}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                {new Date(transaction.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <span
                                            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${getStatusClass(
                                                transaction.status
                                            )}`}
                                        >
                                            {transaction.status}
                                        </span>
                                    </div>
                                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-600">
                                        <div>
                                            <p className="uppercase tracking-[0.2em] text-[10px] text-slate-400">Method</p>
                                            <p className="mt-1 font-medium text-slate-700">{transaction.payment_method}</p>
                                        </div>
                                        <div>
                                            <p className="uppercase tracking-[0.2em] text-[10px] text-slate-400">Status</p>
                                            <p className="mt-1 text-slate-600">{transaction.status}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleConfirm(transaction._id)}
                                        disabled={
                                            transaction.status === "completed" ||
                                            loadingTransactionId === transaction._id
                                        }
                                        className="mt-4 w-full rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {loadingTransactionId === transaction._id
                                            ? "Processing..."
                                            : transaction.status === "completed"
                                                ? "Payment confirmed"
                                                : "Confirm"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminTransactionHistory;
