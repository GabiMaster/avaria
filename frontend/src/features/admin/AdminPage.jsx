import React, { useState, useEffect } from 'react';
import categoriesService from '../../shared/services/categories.service';
import phrasesService from '../../shared/services/phrases.service';
import { handleApiError } from '../../shared/utils/errorHandler';
import Card from '../../shared/components/Card';
import Button from '../../shared/components/Button';
import Loading from '../../shared/components/Loading';
import './AdminPage.css';

const AdminPage = () => {
  const [adminKey, setAdminKey] = useState(localStorage.getItem('adminKey') || '');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('categories');
  
  // Categories state
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });
  const [editingCategory, setEditingCategory] = useState(null);
  
  // Phrases state
  const [phrases, setPhrases] = useState([]);
  const [newPhrase, setNewPhrase] = useState({ categoryId: '', content: '' });
  const [editingPhrase, setEditingPhrase] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedKey = localStorage.getItem('adminKey');
    if (savedKey) {
      setIsAuthenticated(true);
      loadData();
    }
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [categoriesRes, phrasesRes] = await Promise.all([
        categoriesService.getAll(),
        phrasesService.getAll()
      ]);
      setCategories(categoriesRes.data || []);
      setPhrases(phrasesRes.data || []);
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    if (adminKey.trim()) {
      localStorage.setItem('adminKey', adminKey);
      setIsAuthenticated(true);
      loadData();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminKey');
    setIsAuthenticated(false);
    setAdminKey('');
  };

  // ===== CATEGORIES CRUD =====
  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await categoriesService.create(newCategory.name, newCategory.description);
      setNewCategory({ name: '', description: '' });
      await loadData();
      alert('Categoría creada con éxito');
    } catch (err) {
      alert(handleApiError(err));
    }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    try {
      await categoriesService.update(editingCategory.id, editingCategory.name, editingCategory.description);
      setEditingCategory(null);
      await loadData();
      alert('Categoría actualizada con éxito');
    } catch (err) {
      alert(handleApiError(err));
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta categoría? Se eliminarán todas sus frases.')) {
      try {
        await categoriesService.delete(id);
        await loadData();
        alert('Categoría eliminada con éxito');
      } catch (err) {
        alert(handleApiError(err));
      }
    }
  };

  // ===== PHRASES CRUD =====
  const handleCreatePhrase = async (e) => {
    e.preventDefault();
    try {
      await phrasesService.create(newPhrase.categoryId, newPhrase.content);
      setNewPhrase({ categoryId: '', content: '' });
      await loadData();
      alert('Frase creada con éxito');
    } catch (err) {
      alert(handleApiError(err));
    }
  };

  const handleUpdatePhrase = async (e) => {
    e.preventDefault();
    try {
      await phrasesService.update(editingPhrase.id, editingPhrase.category_id, editingPhrase.content);
      setEditingPhrase(null);
      await loadData();
      alert('Frase actualizada con éxito');
    } catch (err) {
      alert(handleApiError(err));
    }
  };

  const handleDeletePhrase = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta frase?')) {
      try {
        await phrasesService.delete(id);
        await loadData();
        alert('Frase eliminada con éxito');
      } catch (err) {
        alert(handleApiError(err));
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-page">
        <Card className="login-card">
          <h2>🔐 Panel de Administración</h2>
          <p>Ingresa la clave de administrador:</p>
          <input
            type="password"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Clave de administrador"
            className="admin-input"
          />
          <Button onClick={handleLogin} fullWidth>Ingresar</Button>
          <p className="hint">Clave por defecto: admin-secret-key-2025</p>
        </Card>
      </div>
    );
  }

  if (loading) {
    return <Loading message="Cargando datos..." />;
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <h1>🎛️ Panel de Administración</h1>
          <Button onClick={handleLogout} variant="secondary" size="small">Cerrar sesión</Button>
        </div>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            Categorías ({categories.length})
          </button>
          <button
            className={`tab ${activeTab === 'phrases' ? 'active' : ''}`}
            onClick={() => setActiveTab('phrases')}
          >
            Frases ({phrases.length})
          </button>
        </div>

        {activeTab === 'categories' && (
          <div className="tab-content">
            <Card>
              <h3>➕ Nueva Categoría</h3>
              <form onSubmit={handleCreateCategory} className="form">
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  placeholder="Nombre de la categoría"
                  required
                  className="form-input"
                />
                <textarea
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                  placeholder="Descripción (opcional)"
                  className="form-textarea"
                />
                <Button type="submit" variant="success">Crear Categoría</Button>
              </form>
            </Card>

            <div className="items-list">
              <h3>📁 Categorías Existentes</h3>
              {categories.map((category) => (
                <Card key={category.id} className="item-card">
                  {editingCategory?.id === category.id ? (
                    <form onSubmit={handleUpdateCategory} className="form">
                      <input
                        type="text"
                        value={editingCategory.name}
                        onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                        required
                        className="form-input"
                      />
                      <textarea
                        value={editingCategory.description}
                        onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                        className="form-textarea"
                      />
                      <div className="button-group">
                        <Button type="submit" variant="success" size="small">Guardar</Button>
                        <Button onClick={() => setEditingCategory(null)} variant="secondary" size="small">Cancelar</Button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="item-info">
                        <h4>{category.name}</h4>
                        {category.description && <p>{category.description}</p>}
                      </div>
                      <div className="button-group">
                        <Button onClick={() => setEditingCategory(category)} size="small">Editar</Button>
                        <Button onClick={() => handleDeleteCategory(category.id)} variant="danger" size="small">Eliminar</Button>
                      </div>
                    </>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'phrases' && (
          <div className="tab-content">
            <Card>
              <h3>➕ Nueva Frase</h3>
              <form onSubmit={handleCreatePhrase} className="form">
                <select
                  value={newPhrase.categoryId}
                  onChange={(e) => setNewPhrase({ ...newPhrase, categoryId: e.target.value })}
                  required
                  className="form-select"
                >
                  <option value="">Selecciona una categoría</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <textarea
                  value={newPhrase.content}
                  onChange={(e) => setNewPhrase({ ...newPhrase, content: e.target.value })}
                  placeholder="Contenido de la frase"
                  required
                  className="form-textarea"
                  rows="4"
                />
                <Button type="submit" variant="success">Crear Frase</Button>
              </form>
            </Card>

            <div className="items-list">
              <h3>💬 Frases Existentes</h3>
              {phrases.map((phrase) => (
                <Card key={phrase.id} className="item-card">
                  {editingPhrase?.id === phrase.id ? (
                    <form onSubmit={handleUpdatePhrase} className="form">
                      <select
                        value={editingPhrase.category_id}
                        onChange={(e) => setEditingPhrase({ ...editingPhrase, category_id: e.target.value })}
                        required
                        className="form-select"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                      <textarea
                        value={editingPhrase.content}
                        onChange={(e) => setEditingPhrase({ ...editingPhrase, content: e.target.value })}
                        required
                        className="form-textarea"
                        rows="4"
                      />
                      <div className="button-group">
                        <Button type="submit" variant="success" size="small">Guardar</Button>
                        <Button onClick={() => setEditingPhrase(null)} variant="secondary" size="small">Cancelar</Button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="item-info">
                        <span className="phrase-category">{phrase.category_name}</span>
                        <p className="phrase-content">{phrase.content}</p>
                      </div>
                      <div className="button-group">
                        <Button onClick={() => setEditingPhrase(phrase)} size="small">Editar</Button>
                        <Button onClick={() => handleDeletePhrase(phrase.id)} variant="danger" size="small">Eliminar</Button>
                      </div>
                    </>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
