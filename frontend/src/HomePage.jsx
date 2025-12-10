import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../shared/components/Card';
import Button from '../shared/components/Button';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="hero-section">
          <h1 className="hero-title">👕 QR Scanner</h1>
          <p className="hero-subtitle">Escanea el código QR de tu remera y descubre frases divertidas</p>
        </div>

        <div className="cards-container">
          <Card className="feature-card">
            <div className="card-icon">📱</div>
            <h3>Escanea el QR</h3>
            <p>Usa la cámara de tu teléfono para escanear el código en tu remera</p>
          </Card>

          <Card className="feature-card">
            <div className="card-icon">🎯</div>
            <h3>Elige una Categoría</h3>
            <p>Selecciona entre chistes, horóscopos, chamuyo y más</p>
          </Card>

          <Card className="feature-card">
            <div className="card-icon">✨</div>
            <h3>Descubre tu Frase</h3>
            <p>Revela una frase única y compártela con tus amigos</p>
          </Card>
        </div>

        <div className="cta-section">
          <Card className="cta-card">
            <h2>¿Listo para empezar?</h2>
            <p>Escanea el código QR de tu remera con la cámara de tu teléfono</p>
            <p className="info-text">
              💡 La URL del QR debe tener este formato: <br />
              <code>https://tu-sitio.com/scan?qr=CODIGO_UNICO</code>
            </p>
          </Card>
        </div>

        <div className="admin-link">
          <Button onClick={() => navigate('/admin')} variant="secondary">
            Panel de Administración
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
