import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../../shared/components/Card';
import Button from '../../shared/components/Button';
import './ResultPage.css';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  if (!result) {
    return (
      <div className="result-page">
        <Card className="error-card">
          <h2>Error</h2>
          <p>No se encontró información del escaneo.</p>
          <Button onClick={() => navigate('/')}>Volver al inicio</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="result-page">
      <div className="result-container">
        <div className="result-header">
          <h1>✨ ¡Tu Frase!</h1>
          <p className="category-badge">{result.category_name}</p>
        </div>

        <Card className="phrase-card">
          <p className="phrase-content">{result.phrase_content}</p>
        </Card>

        <div className="result-footer">
          <p className="scan-info">
            Escaneado el {new Date(result.scanned_at).toLocaleString('es-ES')}
          </p>
          <p className="remember-text">
            💡 Recuerda: Solo puedes escanear cada código QR una vez.
          </p>
        </div>

        <Button onClick={() => navigate('/')} fullWidth size="large">
          Finalizar
        </Button>
      </div>
    </div>
  );
};

export default ResultPage;
