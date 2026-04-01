import { useNavigate } from "react-router-dom";
import { useQuery } from "react-query";
import { getAllUser } from "../../../api/query";
import toast from "react-hot-toast";
import { IAllUser, IErrorResponse } from "../../../interface";

const AllUser = () => {
    const navigate = useNavigate();
    const handleUserClick = (userId: string) => {
        navigate(`/admin-dashboard/manage-user/${userId}`);
    };
    const { data } = useQuery(["getalluser"], getAllUser, {
        onError: (err: IErrorResponse) => {
            if (err?.response?.status === 401) {
                navigate("/admin-login");
                toast.error(err?.response?.data?.message);
            }
        }
    });
    const allUser = data?.data?.users ?? [];
    return (
        <div className="h-full w-full px-6 py-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Admin</p>
                    <h1 className="mt-2 text-2xl font-semibold text-slate-900">Users</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Track accounts, balances, and recent activity at a glance.
                    </p>
                </div>
                <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    {allUser.length} total users
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                <div className="border-b border-slate-200 px-6 py-4">
                    <p className="text-sm font-semibold text-slate-700">User directory</p>
                    <p className="text-xs text-slate-500">Click manage to review profile details.</p>
                </div>

                {allUser.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                            <span className="text-xl">◎</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-700">No users yet</p>
                        <p className="text-xs text-slate-500">New registrations will appear here.</p>
                    </div>
                ) : (
                    <>
                        <div className="hidden sm:block overflow-x-auto">
                            <table className="min-w-[920px] w-full text-sm">
                            <thead className="bg-slate-50 text-[11px] uppercase tracking-[0.3em] text-slate-500">
                                <tr>
                                    <th className="px-6 py-4 text-left font-medium">ID</th>
                                    <th className="px-6 py-4 text-left font-medium">Name</th>
                                    <th className="px-6 py-4 text-left font-medium">Email</th>
                                    <th className="px-6 py-4 text-left font-medium">Balance</th>
                                    <th className="px-6 py-4 text-left font-medium">Registered</th>
                                    <th className="px-6 py-4 text-left font-medium">Status</th>
                                    <th className="px-6 py-4 text-left font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allUser?.map((user: IAllUser) => (
                                    <tr key={user._id} className="border-t border-slate-100 hover:bg-slate-50">
                                        <td className="px-6 py-4 text-xs font-medium text-slate-500">{user._id}</td>
                                        <td className="px-6 py-4 font-semibold text-slate-900">
                                            {user.first_name} {user.last_name}
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{user.email}</td>
                                        <td className="px-6 py-4 font-semibold text-slate-900">
                                            ${user.withdrawable_balance}
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                className="rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
                                                onClick={() => handleUserClick(user._id)}
                                            >
                                                Manage user
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            </table>
                        </div>
                        <div className="sm:hidden divide-y divide-slate-100">
                            {allUser?.map((user: IAllUser) => (
                                <div key={user._id} className="px-5 py-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">
                                                {user.first_name} {user.last_name}
                                            </p>
                                            <p className="text-xs text-slate-500">{user.email}</p>
                                        </div>
                                        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                                            Active
                                        </span>
                                    </div>
                                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-600">
                                        <div>
                                            <p className="uppercase tracking-[0.2em] text-[10px] text-slate-400">ID</p>
                                            <p className="mt-1 font-medium text-slate-700">{user._id}</p>
                                        </div>
                                        <div>
                                            <p className="uppercase tracking-[0.2em] text-[10px] text-slate-400">Balance</p>
                                            <p className="mt-1 font-semibold text-slate-900">${user.withdrawable_balance}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="uppercase tracking-[0.2em] text-[10px] text-slate-400">Registered</p>
                                            <p className="mt-1 text-slate-600">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        className="mt-4 w-full rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-sm"
                                        onClick={() => handleUserClick(user._id)}
                                    >
                                        Manage user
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

export default AllUser;

