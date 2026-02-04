import { useState, useEffect } from 'react'
import GardenView from './components/GardenView'
import TransactionPanel from './components/TransactionPanel'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, TrendingUp, Info } from 'lucide-react'

function App() {
    const [gardenData, setGardenData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchGardenState = async () => {
        try {
            const response = await fetch('/api/garden/state');
            const data = await response.json();
            setGardenData(data);
        } catch (error) {
            console.error("Error fetching garden state:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGardenState();
    }, []);

    return (
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
            <header style={{ marginBottom: '40px', textAlign: 'center' }}>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--primary)' }}
                >
                    Garden Finance
                </motion.h1>
                <p style={{ color: 'var(--text-muted)' }}>Grow your wealth, watch your garden bloom.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
                <main>
                    <motion.div
                        className="glass"
                        style={{ padding: '20px', minHeight: '500px', marginBottom: '30px', position: 'relative', overflow: 'hidden' }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        {loading ? (
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                <p>Loading your paradise...</p>
                            </div>
                        ) : (
                            <GardenView health={gardenData?.health_index || 0} />
                        )}
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="glass card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                <Wallet color="var(--primary)" />
                                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Balance</h3>
                            </div>
                            <p style={{ fontSize: '2rem', fontWeight: '700' }}>₹{gardenData?.balance.toLocaleString() || '0'}</p>
                        </div>
                        <div className="glass card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                <TrendingUp color="var(--primary)" />
                                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Garden Health</h3>
                            </div>
                            <p style={{ fontSize: '2rem', fontWeight: '700' }}>{Math.round((gardenData?.health_index || 0) * 100)}%</p>
                        </div>
                    </div>
                </main>

                <aside>
                    <TransactionPanel onTransactionAdded={fetchGardenState} />

                    <div className="glass" style={{ marginTop: '20px', padding: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <Info size={16} color="var(--secondary)" />
                            <h4 style={{ fontSize: '1rem' }}>How it works</h4>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                            Every time you add a <b>Saving</b>, your garden flowers grow. If you <b>Spend</b> too much, the garden loses its color and plants wither. Maintain a health index above 80% for the best results!
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    )
}

export default App
