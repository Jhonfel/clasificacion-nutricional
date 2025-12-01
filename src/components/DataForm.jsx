import { useState } from 'react';

function DataForm({ onSubmit, onClear }) {
  const [formData, setFormData] = useState({
    name: '',
    weight: '',
    height: '',
    ageYears: '',
    ageMonths: '',
    sex: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalMonths = (parseInt(formData.ageYears) || 0) * 12 + (parseInt(formData.ageMonths) || 0);

    if (totalMonths < 24 || totalMonths > 60) {
      alert('La edad debe estar entre 2 y 5 años (24-60 meses)');
      return;
    }

    onSubmit({
      name: formData.name,
      weight: parseFloat(formData.weight),
      height: parseFloat(formData.height),
      ageMonths: totalMonths,
      sex: formData.sex
    });
  };

  const handleClear = () => {
    setFormData({
      name: '',
      weight: '',
      height: '',
      ageYears: '',
      ageMonths: '',
      sex: ''
    });
    onClear();
  };

  return (
    <div className="data-form">
      <h2>Datos del Paciente</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nombre del paciente"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="weight">Peso (kg)</label>
            <input
              type="number"
              id="weight"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="Ej: 15.5"
              step="0.1"
              min="5"
              max="40"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="height">Talla (cm)</label>
            <input
              type="number"
              id="height"
              name="height"
              value={formData.height}
              onChange={handleChange}
              placeholder="Ej: 100"
              step="0.1"
              min="60"
              max="130"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ageYears">Edad (anos)</label>
            <input
              type="number"
              id="ageYears"
              name="ageYears"
              value={formData.ageYears}
              onChange={handleChange}
              placeholder="Anos"
              min="2"
              max="5"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="ageMonths">Meses</label>
            <input
              type="number"
              id="ageMonths"
              name="ageMonths"
              value={formData.ageMonths}
              onChange={handleChange}
              placeholder="Meses"
              min="0"
              max="11"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Sexo</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="sex"
                value="M"
                checked={formData.sex === 'M'}
                onChange={handleChange}
                required
              />
              <span className="radio-custom"></span>
              Masculino
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="sex"
                value="F"
                checked={formData.sex === 'F'}
                onChange={handleChange}
              />
              <span className="radio-custom"></span>
              Femenino
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Evaluar
          </button>
          <button type="button" className="btn-secondary" onClick={handleClear}>
            Limpiar
          </button>
        </div>
      </form>
    </div>
  );
}

export default DataForm;
