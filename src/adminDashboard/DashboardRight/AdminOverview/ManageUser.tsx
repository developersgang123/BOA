import { useQuery, useMutation } from "react-query";
import { useNavigate, useParams } from "react-router-dom";
import { getOneUser } from "../../../api/query";
import { useState, useEffect } from "react";
import { updateUser, deleteUser } from "../../../api/mutation";
import toast from "react-hot-toast";
import { IErrorResponse } from "../../../interface";

export interface ApiResponseUser {
  first_name: string;
  last_name: string;
  email: string;
  status: string;
  withdrawable_balance: number;
  total_balance: number;
  total_invest: number;
  createdAt: string;
}

const ManageUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [isConfirmVisible, setConfirmVisible] = useState(false);
  const [userInfo, setUserInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    status: '',
    withdrawableBalance: '',
    totalBalance: '',
    totalInvest: '',
    createdAt: '',
  });

  const toggleDropdown = () => {
    setDropdownVisible(!isDropdownVisible);
  };

  const showConfirmPopup = () => {
    setConfirmVisible(true);
    setDropdownVisible(false);
  };

  const hideConfirmPopup = () => {
    setConfirmVisible(false);
  };

  const { data } = useQuery(["getoneuser", id], () => getOneUser(id), {
    onError: (err: IErrorResponse) => {
      if (err?.response?.status === 401) {
        navigate('/admin-login')
        toast.error(err?.response?.data?.message)
      }
    }
  });

  const user = data?.data?.data

  useEffect(() => {
    if (user) {
      setUserInfo({
        firstName: user.first_name || '',
        lastName: user.last_name || '',
        email: user.email || '',
        status: user.status || '',
        withdrawableBalance: user.withdrawable_balance?.toFixed(0) || '',
        totalBalance: user.total_balance?.toFixed(0) || '',
        totalInvest: user.total_invest?.toFixed(0) || '',
        createdAt: new Date(user.createdAt).toLocaleDateString() || '',
      });
    }
  }, [user]);

  const handleInputChange = (e: { target: { name: string; value: string } }) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({ ...prev, [name]: value }));
  };

  const { mutate: deleteUserMutate } = useMutation(["deleteUser"], deleteUser, {
    onSuccess: () => {
      toast.success('User deleted successfully')
      navigate('/admin-dashboard/alluser')
    },
    onError: () => {
      toast.error('Failed to delete user')
    }
  })

  const confirmDelete = () => {
    deleteUserMutate(id)
    setConfirmVisible(false);
  };

  const { mutate: updateUserMutation, isLoading } = useMutation(updateUser, {
    onSuccess: () => {
      toast.success('User updated successfully');
    },
    onError: () => {
      toast.error('Failed to update user');
    },
  });

  const handleUpdateDetails = () => {
    updateUserMutation({
      id,
      first_name: userInfo.firstName,
      last_name: userInfo.lastName,
      total_balance: parseFloat(userInfo.totalBalance),
      total_invest: parseFloat(userInfo.totalInvest),
      withdrawable_balance: parseFloat(userInfo.withdrawableBalance),
    });
  };

  return (
    <div className="min-h-screen  py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-black">Manage User</h1>
            <p className="mt-1 text-black">View and edit user information</p>
          </div>

          <div className="flex gap-3 relative">
            <button
              onClick={() => navigate('/admin-dashboard/alluser')}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-black rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            <button
              onClick={toggleDropdown}
              className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-black rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              Actions
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <button
              onClick={toggleDropdown}
              className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-black rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              Message
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isDropdownVisible && (
              <div className="absolute top-12 right-0 bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-48 z-10">
                <button
                  onClick={showConfirmPopup}
                  className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete User
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-100 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-black">Account Balance</p>
                <p className="text-2xl font-bold text-black">${userInfo.withdrawableBalance}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-black">Total Profit</p>
                <p className="text-2xl font-bold text-black">${userInfo.totalBalance}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-black">Total Investment</p>
                <p className="text-2xl font-bold text-black">${userInfo.totalInvest}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-black">Status</p>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 mt-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  Active
                </span>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-black mb-6">User Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <p className="text-sm font-medium text-black">Full Name</p>
              <p className="text-lg text-black mt-1">{userInfo.firstName} {userInfo.lastName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-black">Email Address</p>
              <p className="text-lg text-black mt-1">{userInfo.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-black">Registration Date</p>
              <p className="text-lg text-black mt-1">{userInfo.createdAt}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-black mb-6">Edit User Details</h2>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={userInfo.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter first name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={userInfo.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter last name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={userInfo.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Account Balance
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    name="withdrawableBalance"
                    value={userInfo.withdrawableBalance}
                    onChange={handleInputChange}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Total Profit
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    name="totalBalance"
                    value={userInfo.totalBalance}
                    onChange={handleInputChange}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Total Investment
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    name="totalInvest"
                    value={userInfo.totalInvest}
                    onChange={handleInputChange}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Registration Date
                </label>
                <input
                  type="text"
                  name="createdAt"
                  value={userInfo.createdAt}
                  disabled
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <button
                type="button"
                onClick={handleUpdateDetails}
                disabled={isLoading}
                className="lg:px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-black font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 max-[650px]:w-full max-[650px]:flex max-[650px]:justify-center "
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Updating...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Update Details
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {isConfirmVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-black text-center mb-2">Delete User</h3>
            <p className="text-black text-center mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={hideConfirmPopup}
                className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-black rounded-lg transition-colors duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUser;