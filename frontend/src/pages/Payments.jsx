import { useEffect, useState } from "react";
import { fetchPayments, createPayment, updatePayment, deletePayment } from '../services/paymentApi'

function Payment(){
  const [payments, setPayments] = useState([]);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editAmount, setEditAmount] = useState('');
  const [editDescription, setEditDescription] = useState('');

  useEffect(() => {
    loadPayments();
  }, [])

  const loadPayments = async () => {
    try {
      const data = await fetchPayments();
      setPayments(data || []);
    } catch (error) {
      console.error("Error fetching payments", error);
    }
  }

  const handleAddPayment = async () => {
    if (!amount || !description || !date) return;
    
    try {
      const newPayment = await createPayment({ amount, description, date });
      setPayments([...payments, newPayment]);
      setAmount('');
      setDescription('');
      setDate('');
    } catch (error) {
      console.error("Error creating payment", error);
    }
  }

  const handleEdit = (payment) => {
    setEditingId(payment.id);
    setEditAmount(payment.amount.toString());
    setEditDescription(payment.description);
  }

  const handleSaveEdit = async (id) => {
    try {
      const updated = await updatePayment(id, {
        amount: editAmount,
        description: editDescription
      });
      setPayments(payments.map(p => p.id === id ? updated : p));
      setEditingId(null);
    } catch (error) {
      console.error("Error updating payment", error);
    }
  }

  const handleRemovePayment = async (id) => {
    try {
      await deletePayment(id);
      setPayments(payments.filter(payment => payment.id !== id));
    } catch (error) {
      console.error("Error deleting payment", error);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Payments</h1>
      
      <div className="bg-gray-50 p-4 rounded mb-6">
        <h2 className="text-lg font-semibold mb-3">Add Payment</h2>
        <div className="flex gap-3 mb-3">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            className="flex-1 px-3 py-2 border rounded"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="flex-1 px-3 py-2 border rounded"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-2 border rounded"
          />
        </div>
        <button 
          onClick={handleAddPayment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Payment
        </button>
      </div>

      <div className="space-y-2">
        {payments.map(payment => (
          <div key={payment.id} className="bg-white border rounded p-4 flex items-center justify-between">
            {editingId === payment.id ? (
              <>
                <div className="flex gap-3 flex-1">
                  <input
                    type="number"
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    className="w-24 px-2 py-1 border rounded"
                  />
                  <input
                    type="text"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="flex-1 px-2 py-1 border rounded"
                  />
                  <span className="text-gray-500">{payment.date}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSaveEdit(payment.id)}
                    className="px-3 py-1 bg-green-500 text-white rounded text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-3 py-1 bg-gray-500 text-white rounded text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex-1">
                  <span className="font-semibold">${payment.amount}</span>
                  <span className="ml-4 text-gray-600">{payment.description}</span>
                  <span className="ml-4 text-gray-400 text-sm">{payment.date}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(payment)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleRemovePayment(payment.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Payment