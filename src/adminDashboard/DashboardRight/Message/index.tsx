import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "react-query";
import { useState } from "react";
import { sendMessage } from "../../../api/mutation";

export interface MessageFormInputs {
    subject: string;
    message: string;
};

const Message = () => {
    const { id } = useParams<{ id: string }>();
    const { register, handleSubmit, reset } = useForm<MessageFormInputs>();
    const [success, setSuccess] = useState(false);

    const mutation = useMutation({
        mutationFn: (data: MessageFormInputs) => sendMessage({ id: id || "", data }),
        onSuccess: () => {
            setSuccess(true);
            reset();
        },
    });

    const onSubmit = (data: MessageFormInputs) => {
        mutation.mutate(data);
    };

    return (
        <div className="h-full w-full px-6 py-10">
            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Admin</p>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-900">Send a message</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Write a clear update for the user and track delivery status.
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-semibold text-slate-700">Compose</p>
                            <p className="text-xs text-slate-500">Recipient ID: {id || "Unknown"}</p>
                        </div>
                        <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                            Secure delivery
                        </div>
                    </div>

                    {success && (
                        <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                            Message sent successfully.
                        </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div>
                            <label className="text-sm font-medium text-slate-700">Subject</label>
                            <input
                                {...register("subject", { required: true })}
                                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:bg-white"
                                placeholder="Enter subject"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-700">Message body</label>
                            <textarea
                                {...register("message", { required: true })}
                                className="mt-2 h-40 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:bg-white"
                                placeholder="Type your message here"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                            disabled={mutation.isLoading}
                        >
                            {mutation.isLoading ? "Sending..." : "Send message"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Message;
