import { useState } from 'react';
import { PlusCircle, MinusCircle, Send } from 'lucide-react';

const TransactionPanel = ({ onTransactionAdded }) => {
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('saving');
    const [category, setCategory] = useState('General');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!amount || isNaN(amount)) return;

        setLoading(true);
        try {
            const response = await fetch('/api/transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: parseFloat(amount),
                    type,
                    category
                })
            });

            if (response.ok) {
                setAmount('');
                onTransactionAdded();
            }
        } catch (error) {
            console.error("Error adding transaction:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', fontWeight: '600' }}>Add Transaction</h2>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Amount (₹)</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        style={{
                            width: '100%', padding: '12px', borderRadius: '10px',
                            background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)',
                            color: 'white', fontSize: '1.1rem'
                        }}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                    <button
                        type="button"
                        onClick={() => setType('saving')}
                        style={{
                            padding: '10px', borderRadius: '10px', border: '1px solid var(--border)',
                            background: type === 'saving' ? 'var(--primary)' : 'transparent',
                            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            cursor: 'pointer', transition: 'all 0.2s'
                        }}
                    >
                        <PlusCircle size={18} /> Saving
                    </button>
                    <button
                        type="button"
                        onClick={() => setType('spending')}
                        style={{
                            padding: '10px', borderRadius: '10px', border: '1px solid var(--border)',
                            background: type === 'spending' ? 'hsl(0, 70%, 50%)' : 'transparent',
                            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            cursor: 'pointer', transition: 'all 0.2s'
                        }}
                    >
                        <MinusCircle size={18} /> Spending
                    </button>
                </div>

                <button
                    className="btn-primary"
                    type="submit"
                    disabled={loading}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                >
                    {loading ? 'Processing...' : <><Send size={18} /> Record to Garden</>}
                </button>
            </form>
        </div>
    );
};

export default TransactionPanel;
