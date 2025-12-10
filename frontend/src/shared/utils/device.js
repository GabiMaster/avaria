// Generar o recuperar un device ID único para este navegador
export const getDeviceId = () => {
  let deviceId = localStorage.getItem('deviceId');
  
  if (!deviceId) {
    deviceId = `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('deviceId', deviceId);
  }
  
  return deviceId;
};

// Extraer QR code del URL (cuando se escanea el QR)
export const getQRCodeFromURL = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get('qr') || params.get('code');
};
