interface VictoryScreenProps {
  onRestart: () => void;
}

export function VictoryScreen({ onRestart }: VictoryScreenProps) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      color: 'white',
      textAlign: 'center'
    }}>
      <div style={{
        background: 'rgba(0, 0, 0, 0.8)',
        padding: '40px',
        borderRadius: '20px',
        maxWidth: '600px',
        margin: '20px'
      }}>
        <h1 style={{
          fontSize: '4rem',
          marginBottom: '20px',
          textShadow: '3px 3px 6px rgba(0, 0, 0, 0.5)',
          background: 'linear-gradient(45deg, #ffd93d, #ff6b6b)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          VICTORY!
        </h1>
        
        <h2 style={{
          fontSize: '1.8rem',
          marginBottom: '30px',
          color: '#e0e0e0'
        }}>
          🏰 Princess Saved! 👸
        </h2>
        
        <p style={{
          fontSize: '1.2rem',
          marginBottom: '30px',
          lineHeight: '1.6',
          color: '#b0b0b0'
        }}>
          Your brave sacrifices have paid off!
          <br />
          The princess is safe and the kingdom rejoices!
        </p>
        
        <button
          onClick={onRestart}
          style={{
            fontSize: '1.5rem',
            padding: '15px 40px',
            background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            textTransform: 'uppercase',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(0, 210, 255, 0.4)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 210, 255, 0.6)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 210, 255, 0.4)';
          }}
        >
          Play Again
        </button>
        
        <p style={{
          fontSize: '0.9rem',
          marginTop: '20px',
          color: '#888',
          fontStyle: 'italic'
        }}>
          Press R to restart
        </p>
      </div>
    </div>
  );
}
