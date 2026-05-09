import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Partners.css';

function Partners() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, clinic, gym, lab

  useEffect(() => {
    // Simula carregamento de dados (depois substitua pela API real)
    setTimeout(() => {
      const mockPartners = [
        { id: 1, name: 'Clínica Saúde Total', type: 'clinic', email: 'contato@saudetotal.com', phone: '(11) 99999-1111', status: 'active' },
        { id: 2, name: 'Academia Body Fit', type: 'gym', email: 'contato@bodyfit.com', phone: '(11) 99999-2222', status: 'active' },
        { id: 3, name: 'Laboratório LabVida', type: 'lab', email: 'contato@labvida.com', phone: '(11) 99999-3333', status: 'inactive' },
        { id: 4, name: 'Clínica Bem Estar', type: 'clinic', email: 'bemestar@clinica.com', phone: '(11) 98888-4444', status: 'active' },
        { id: 5, name: 'Studio Pilates', type: 'gym', email: 'contato@studiopilates.com', phone: '(11) 97777-5555', status: 'active' },
      ];
      setPartners(mockPartners);
      setLoading(false);
    }, 500);
  }, []);

  const filteredPartners = filter === 'all' 
    ? partners 
    : partners.filter(p => p.type === filter);

  const getTypeLabel = (type) => {
    switch(type) {
      case 'clinic': return 'Clínica';
      case 'gym': return 'Academia / Studio';
      case 'lab': return 'Laboratório';
      default: return type;
    }
  };

  const getTypeClass = (type) => {
    switch(type) {
      case 'clinic': return 'badge clinic';
      case 'gym': return 'badge gym';
      case 'lab': return 'badge lab';
      default: return 'badge';
    }
  };

  if (loading) return <div className="loading">Carregando parceiros...</div>;

  return (
    <div className="partners-container">
      <div className="partners-header">
        <h1>Parceiros</h1>
        <Link to="/" className="back-btn">← Voltar ao Dashboard</Link>
      </div>

      <div className="filter-bar">
        <button className={filter === 'all' ? 'filter-active' : ''} onClick={() => setFilter('all')}>Todos</button>
        <button className={filter === 'clinic' ? 'filter-active' : ''} onClick={() => setFilter('clinic')}>Clínicas</button>
        <button className={filter === 'gym' ? 'filter-active' : ''} onClick={() => setFilter('gym')}>Academias</button>
        <button className={filter === 'lab' ? 'filter-active' : ''} onClick={() => setFilter('lab')}>Laboratórios</button>
      </div>

      <div className="partners-table-wrapper">
        <table className="partners-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Tipo</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredPartners.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td><span className={getTypeClass(p.type)}>{getTypeLabel(p.type)}</span></td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
                <td>
                  <span className={`status ${p.status}`}>
                    {p.status === 'active' ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td>
                  <button className="edit-btn">Editar</button>
                  <button className="delete-btn">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Partners;