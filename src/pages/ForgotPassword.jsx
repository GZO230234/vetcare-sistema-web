import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

function ForgotPassword() {
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');
    setEnviando(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Hubo un error al procesar la solicitud.');
      } else {
        setMensaje(data.message || 'Si el correo está registrado, enviaremos un enlace para restablecer la contraseña.');
      }
    } catch (err) {
      console.error(err);
      setError('No se pudo conectar al servidor.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '15px', left: '20px' }}>
          <Link to="/login" style={{ color: '#007BFF', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}>← Volver a iniciar sesión</Link>
        </div>
        <h2 style={{ marginTop: '20px' }}>¿Olvidaste tu contraseña?</h2>
        <p style={{ color: '#555', fontSize: '0.95rem' }}>
          Escribe tu correo y te enviaremos un enlace para crear una nueva contraseña.
        </p>
        {error && <div className="error-message">{error}</div>}
        {mensaje && (
          <div style={{ color: '#28a745', fontWeight: 'bold', margin: '1rem 0' }}>✅ {mensaje}</div>
        )}
        {!mensaje && (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Correo Electrónico</label>
              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="auth-btn" disabled={enviando}>
              {enviando ? 'Enviando...' : 'Enviar enlace de recuperación'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
