import { motion } from 'framer-motion';

const GardenView = ({ health }) => {
    // Logic to determine visual complexity based on health
    const flowerCount = Math.floor(health * 15);
    const isHealthy = health > 0.6;
    const isDying = health < 0.3;

    // HSL Color logic for saturation based on health
    const grassColor = `hsl(142, ${Math.max(20, health * 70)}%, ${Math.max(20, health * 40)}%)`;
    const skyColor = `hsl(200, ${Math.max(10, health * 80)}%, ${Math.max(10, health * 20)}%)`;

    return (
        <div style={{ width: '100%', height: '400px', position: 'relative', background: skyColor, borderRadius: '15px', overflow: 'hidden', transition: 'background 1s ease' }}>

            {/* Sun/Moon */}
            <motion.div
                animate={{
                    y: isHealthy ? [0, -10, 0] : [20, 20],
                    opacity: health
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute', top: '40px', right: '60px',
                    width: '60px', height: '60px', borderRadius: '50%',
                    background: 'radial-gradient(circle, #ffd700, #ff8c00)',
                    boxShadow: '0 0 40px #ff8c00'
                }}
            />

            {/* Ground */}
            <div style={{
                position: 'absolute', bottom: 0, width: '100%', height: '120px',
                background: grassColor, transition: 'background 1s ease'
            }} />

            {/* Flowers/Plants */}
            <div style={{ position: 'absolute', bottom: '100px', width: '100%', display: 'flex', justifyContent: 'space-around', padding: '0 40px' }}>
                {[...Array(Math.max(1, flowerCount))].map((_, i) => (
                    <motion.div
                        key={i}
                        className="sway"
                        style={{
                            width: '10px', height: '40px', background: '#3a5a40',
                            borderRadius: '5px', position: 'relative'
                        }}
                    >
                        <div style={{
                            position: 'absolute', top: '-15px', left: '-10px',
                            width: '30px', height: '30px', borderRadius: '50%',
                            background: `hsl(${i * 40}, 70%, 60%)`,
                            opacity: health + 0.2,
                            filter: isDying ? 'grayscale(1)' : 'none'
                        }} />
                    </motion.div>
                ))}
            </div>

            {/* Butterflies (Only if very healthy) */}
            {health > 0.8 && [...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        rotate: [0, 20, 0]
                    }}
                    transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
                    style={{ position: 'absolute', top: '100px', left: `${20 + i * 30}%`, fontSize: '24px' }}
                >
                    🦋
                </motion.div>
            ))}

            {/* Status Message Overlay */}
            <div style={{ position: 'absolute', bottom: '20px', width: '100%', textAlign: 'center' }}>
                <p style={{
                    color: 'white', fontWeight: '600', textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                    background: 'rgba(0,0,0,0.3)', padding: '5px 20px', borderRadius: '20px', display: 'inline-block'
                }}>
                    {isDying ? "⚠️ Your garden needs water (savings)!" : isHealthy ? "✨ Your garden is thriving!" : "🌱 Growing steady..."}
                </p>
            </div>
        </div>
    );
};

export default GardenView;
