interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
          background: 'linear-gradient(45deg, #ff6b6b, #ffd93d)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          SACRIFICE
        </h1>
        
        <h2 style={{
          fontSize: '1.5rem',
          marginBottom: '30px',
          color: '#e0e0e0'
        }}>
          Save the Princess
        </h2>
        
        <p style={{
          fontSize: '1.1rem',
          marginBottom: '30px',
          lineHeight: '1.6',
          color: '#b0b0b0'
        }}>
          Navigate dangerous obstacles and make sacrifices to reach the princess.
          <br />
          Use arrow keys to move and jump. Avoid the red demons!
        </p>
        
        <button
          onClick={onStart}
          style={{
            fontSize: '1.5rem',
            padding: '15px 40px',
            background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            textTransform: 'uppercase',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.6)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
          }}
        >
          Start Game
        </button>
        
        <p style={{
          fontSize: '0.9rem',
          marginTop: '20px',
          color: '#888',
          fontStyle: 'italic'
        }}>
          Press SPACE or ENTER to start • M to mute/unmute
        </p>
      </div>
    </div>
  );
}
