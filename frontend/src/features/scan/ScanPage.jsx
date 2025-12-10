import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import scanService from '../../shared/services/scan.service';
import categoriesService from '../../shared/services/categories.service';
import { getDeviceId, getQRCodeFromURL } from '../../shared/utils/device';
import { handleApiError } from '../../shared/utils/errorHandler';
import Card from '../../shared/components/Card';
import Button from '../../shared/components/Button';
import Loading from '../../shared/components/Loading';
import './ScanPage.css';

const ScanPage = () => {
  const navigate = useNavigate();
  const [qrCode, setQrCode] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validating, setValidating] = useState(false);

  useEffect(() => {
    const initializeScan = async () => {
      try {
        // 1. Obtener QR code del URL
        const code = getQRCodeFromURL();
        if (!code) {
          setError('No se detectó ningún código QR. Por favor, escanea un código válido.');
          setLoading(false);
          return;
        }
        setQrCode(code);

        // 2. Validar que el usuario no haya escaneado este QR antes
        setValidating(true);
        const deviceId = getDeviceId();
        await scanService.validateScan(code, deviceId);

        // 3. Cargar categorías disponibles
        const response = await categoriesService.getAll();
        setCategories(response.data || []);
        
        setLoading(false);
        setValidating(false);
      } catch (err) {
        setError(handleApiError(err));
        setLoading(false);
        setValidating(false);
      }
    };

    initializeScan();
  }, []);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const handleRevealPhrase = async () => {
    if (!selectedCategory) {
      setError('Por favor, selecciona una categoría');
      return;
    }

    try {
      setLoading(true);
      const deviceId = getDeviceId();
      const response = await scanService.revealPhrase(qrCode, deviceId, selectedCategory.id);
      
      // Navegar a la página de resultado con la frase
      navigate('/result', { state: { result: response.data } });
    } catch (err) {
      setError(handleApiError(err));
      setLoading(false);
    }
  };

  if (loading || validating) {
    return <Loading message={validating ? 'Validando código QR...' : 'Cargando categorías...'} />;
  }

  if (error) {
    return (
      <div className="scan-page">
        <Card className="error-card">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <Button onClick={() => navigate('/')}>Volver al inicio</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="scan-page">
      <div className="scan-container">
        <h1>🎉 ¡Código QR válido!</h1>
        <p className="subtitle">Selecciona una categoría para revelar tu frase:</p>

        <div className="categories-grid">
          {categories.map((category) => (
            <Card
              key={category.id}
              className={`category-card ${selectedCategory?.id === category.id ? 'selected' : ''}`}
              onClick={() => handleCategorySelect(category)}
            >
              <h3>{category.name}</h3>
              {category.description && <p className="category-description">{category.description}</p>}
            </Card>
          ))}
        </div>

        {categories.length === 0 && (
          <p className="no-categories">No hay categorías disponibles en este momento.</p>
        )}

        <Button
          onClick={handleRevealPhrase}
          disabled={!selectedCategory}
          fullWidth
          size="large"
        >
          Revelar Frase 🎁
        </Button>
      </div>
    </div>
  );
};

export default ScanPage;
