function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at top, #0a3d38 0%, #051715 50%, #000000 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(10, 61, 56, 0.8)',
        border: '2px solid #00ff9d',
        borderRadius: '12px',
        padding: '30px',
        maxWidth: '800px',
        margin: '40px auto',
        boxShadow: '0 0 30px rgba(0, 255, 157, 0.3)'
      }}>
        <h1 style={{
          fontSize: '3rem',
          color: '#00ff9d',
          textShadow: '0 0 10px #00ff9d',
          marginBottom: '20px',
          fontFamily: 'monospace'
        }}>
          íº€ BACKEND AI PORTFOLIO
        </h1>
        
        <div style={{
          borderLeft: '3px solid #f89820',
          paddingLeft: '20px',
          marginBottom: '30px'
        }}>
          <h2 style={{ color: '#00f7ff', marginBottom: '10px' }}>Java Backend Developer & AI/ML Engineer</h2>
          <p style={{ color: '#c0c0c0' }}>Building scalable systems with Java, Spring Boot, and Machine Learning</p>
        </div>
        
        <div style={{
          background: 'rgba(248, 152, 32, 0.1)',
          border: '1px solid rgba(248, 152, 32, 0.3)',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h3 style={{ color: '#f89820', marginBottom: '10px' }}>System Status</h3>
          <div style={{ color: '#00ff9d' }}>âœ… Server running on localhost:3000</div>
          <div style={{ color: '#00ff9d' }}>âœ… React application loaded successfully</div>
          <div style={{ color: '#00ff9d' }}>âœ… Portfolio ready for development</div>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['Java 17', 'Spring Boot', 'Python', 'TensorFlow', 'Docker', 'PostgreSQL', 'Microservices', 'Kubernetes'].map((tech) => (
            <span key={tech} style={{
              background: 'rgba(0, 255, 157, 0.1)',
              border: '1px solid #00ff9d',
              color: '#00ff9d',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '14px'
            }}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
