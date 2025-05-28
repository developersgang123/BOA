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
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Send a Message</h2>
            {success && <p className="text-green-600 mb-4">Message sent successfully!</p>}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Subject</label>
                    <input
                        {...register("subject", { required: true })}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
                        placeholder="Enter subject"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Message Body</label>
                    <textarea
                        {...register("message", { required: true })}
                        className="w-full border border-gray-300 rounded px-3 py-2 h-32 resize-none focus:outline-none focus:ring focus:ring-blue-200"
                        placeholder="Type your message here"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded  transition"
                    disabled={mutation.isLoading}
                >
                    {mutation.isLoading ? "Sending..." : "Send Message"}
                </button>
            </form>
        </div>
    );
};

export default Message;
