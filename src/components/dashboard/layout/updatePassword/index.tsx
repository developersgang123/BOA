import { BsArrowLeftShort } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { useMutation } from 'react-query';
import { IErrorResponse, IResponseData } from "../../../../interface";
import { userUpdatePassword } from "../../../../api/mutation";

interface PasswordUpdateData {
    old_password: string;
    new_password: string;
}

const UpdatePassword = () => {
    const navigate = useNavigate();
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');

    const { mutate, isLoading } = useMutation((data: PasswordUpdateData) => userUpdatePassword(data.old_password, data.new_password), {
        onSuccess: (data: IResponseData) => {
            toast.success(data?.data?.message);
            navigate('/dashboard');
        },
        onError: (error: IErrorResponse) => {
            toast.error(error?.response?.data?.message);
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (newPassword !== confirmNewPassword) {
            toast.error('New password and confirm password do not match');
            return;
        }

        mutate({ old_password: oldPassword, new_password: newPassword });
    };

    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-[900px] px-6 py-8 flex flex-col gap-6">
                <span className="w-full flex items-center gap-2 text-[#CFA85A] cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <BsArrowLeftShort />
                    <p>Dashboard</p>
                </span>
                <p className="text-3xl md:text-4xl font-serif text-[#F7F3EA]">Password Reset</p>
                <p className="w-full md:w-[80%] leading-normal text-[#9DB0C3]">
                    Fill the form below to change your password.
                </p>
                <form onSubmit={handleSubmit} className="w-full md:w-[70%] rounded-[16px] flex flex-col bg-[#111A23] border border-[#263342] gap-6 p-6">
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Old Password</label>
                        <input
                            type="password"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            className="w-full md:w-[70%] h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            required
                        />
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full md:w-[70%] h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            required
                        />
                    </span>
                    <span className="w-full flex flex-col gap-2">
                        <label className="text-sm text-[#9DB0C3]">Confirm New Password</label>
                        <input
                            type="password"
                            value={confirmNewPassword}
                            onChange={(e) => setConfirmNewPassword(e.target.value)}
                            className="w-full md:w-[70%] h-[48px] px-3 bg-[#0F1720] border border-[#263342] rounded-[10px] outline-none text-white placeholder:text-[#526173]"
                            required
                        />
                    </span>
                    <div className="w-full">
                        <button
                            type="submit"
                            className="w-full md:w-[70%] h-[48px] text-[#0B1118] rounded-[999px] bg-[#CFA85A] hover:bg-[#B68F48] transition-colors"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Updating Password...' : 'Update Password'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdatePassword;
