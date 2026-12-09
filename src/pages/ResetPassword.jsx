import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [contrasenaNueva, setContrasenaNueva] = useState('');
  const [confirmacion, setConfirmacion] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    if (contrasenaNueva !== confirmacion) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setEnviando(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contrasenaNueva })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'El enlace es inválido o ya expiró.');
      } else {
        setMensaje(data.message || 'Contraseña actualizada correctamente.');
        setTimeout(() => navigate('/login'), 2500);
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
      <div className="auth-box">
        <h2>Crear nueva contraseña</h2>
        {error && <div className="error-message">{error}</div>}
        {mensaje && (
          <div style={{ color: '#28a745', fontWeight: 'bold', margin: '1rem 0' }}>✅ {mensaje}</div>
        )}
        {!mensaje && (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Nueva contraseña</label>
              <input
                type="password"
                value={contrasenaNueva}
                onChange={(e) => setContrasenaNueva(e.target.value)}
                minLength={6}
                required
              />
            </div>
            <div className="form-group">
              <label>Confirmar contraseña</label>
              <input
                type="password"
                value={confirmacion}
                onChange={(e) => setConfirmacion(e.target.value)}
                minLength={6}
                required
              />
            </div>
            <button type="submit" className="auth-btn" disabled={enviando}>
              {enviando ? 'Guardando...' : 'Restablecer contraseña'}
            </button>
          </form>
        )}
        {mensaje && (
          <div className="auth-footer">
            <Link to="/login" className="auth-link">Ir a iniciar sesión</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
