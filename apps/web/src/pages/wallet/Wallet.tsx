import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { walletAPI, paymentsAPI } from '../../services/api';

export default function Wallet() {
  const [addMoneyAmount, setAddMoneyAmount] = useState('');
  const [showAddMoney, setShowAddMoney] = useState(false);

  const { data: walletData, refetch } = useQuery({
    queryKey: ['wallet'],
    queryFn: () => walletAPI.getBalance()
  });

  const { data: transactionsData } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => walletAPI.getTransactions(1)
  });

  const addMoneyMutation = useMutation({
    mutationFn: (amount: number) => paymentsAPI.createOrder({ amount }),
    onSuccess: () => {
      setAddMoneyAmount('');
      setShowAddMoney(false);
      refetch();
    }
  });

  const wallet = walletData?.data || { balance: 0, totalCredit: 0, totalDebit: 0 };
  const transactions = transactionsData?.data || [];

  const handleAddMoney = () => {
    if (addMoneyAmount) {
      addMoneyMutation.mutate(parseInt(addMoneyAmount));
    }
  };

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Wallet</h1>
        <p className="text-gray-600 mt-2">Manage your account balance and transactions</p>
      </div>

      {/* Wallet Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg text-white p-8">
          <p className="text-sm opacity-90">Current Balance</p>
          <p className="text-4xl font-bold mt-2">₹{wallet.balance}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg text-white p-8">
          <p className="text-sm opacity-90">Total Credit</p>
          <p className="text-4xl font-bold mt-2">₹{wallet.totalCredit}</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg text-white p-8">
          <p className="text-sm opacity-90">Total Debit</p>
          <p className="text-4xl font-bold mt-2">₹{wallet.totalDebit}</p>
        </div>
      </div>

      {/* Add Money Section */}
      {!showAddMoney ? (
        <div className="mb-8">
          <button
            onClick={() => setShowAddMoney(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold"
          >
            Add Money to Wallet
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Add Money</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Amount (₹)</label>
              <input
                type="number"
                value={addMoneyAmount}
                onChange={(e) => setAddMoneyAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[100, 500, 1000, 5000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setAddMoneyAmount(amount.toString())}
                  className="bg-gray-100 hover:bg-blue-100 text-gray-900 py-2 rounded-lg font-semibold transition"
                >
                  ₹{amount}
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddMoney}
                disabled={addMoneyMutation.isPending || !addMoneyAmount}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-semibold"
              >
                {addMoneyMutation.isPending ? 'Processing...' : 'Continue to Payment'}
              </button>
              <button
                onClick={() => setShowAddMoney(false)}
                className="bg-gray-200 text-gray-900 px-6 py-2 rounded-lg hover:bg-gray-300 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction History */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Transaction History</h2>
        </div>

        {transactions.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.map((txn: any, index: number) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">-</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{txn.description || 'Transaction'}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      txn.type === 'credit'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {txn.type === 'credit' ? '+' : '-'}₹{txn.amount}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center text-gray-600">
            <p>No transactions yet. Start by adding money to your wallet!</p>
          </div>
        )}
      </div>
    </div>
  );
}
