import { useEffect, useState } from 'react';
import http from '../api/http';
import { useAuth } from '../context/AuthContext.jsx';
import LoanTable from '../components/LoanTable.jsx';
import AssignLoanForm from '../components/AssignLoanForm.jsx';

export default function Loans() {
  const { user } = useAuth();
  const canManage = user?.role === 'administrador' || user?.role === 'encargado';

  const [loans, setLoans] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [assignError, setAssignError] = useState('');

  async function loadLoans() {
    const { data } = await http.get('/loans', { params: statusFilter ? { status: statusFilter } : {} });
    setLoans(data.data ?? data);
  }

  useEffect(() => {
    loadLoans();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  async function handleReturn(loanId) {
    await http.post(`/loans/${loanId}/devolver`);
    loadLoans();
  }

  async function handleApprove(loanId) {
    await http.post(`/loans/${loanId}/aprobar`);
    loadLoans();
  }

  async function handleReject(loanId) {
    await http.post(`/loans/${loanId}/rechazar`);
    loadLoans();
  }

  async function handleAssignLoan(form) {
    setAssignError('');
    try {
      await http.post('/loans', form);
      setShowAssignForm(false);
      loadLoans();
    } catch (err) {
      setAssignError(err.response?.data?.message || 'No se pudo registrar el préstamo.');
    }
  }

  return (
    <div className="page">
      <h1>{user?.role === 'cliente' ? 'Mis préstamos' : 'Préstamos'}</h1>

      {canManage && (
        <div className="page-actions">
          <button
            onClick={() => {
              setAssignError('');
              setShowAssignForm(true);
            }}
          >
            Registrar préstamo
          </button>
        </div>
      )}

      {canManage && (
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="">Todos los estados</option>
          <option value="solicitado">Solicitado</option>
          <option value="prestado">Prestado</option>
          <option value="atrasado">Atrasado</option>
          <option value="devuelto">Devuelto</option>
          <option value="cancelado">Cancelado</option>
        </select>
      )}

      {assignError && <p className="error">{assignError}</p>}

      {showAssignForm && (
        <AssignLoanForm onSubmit={handleAssignLoan} onCancel={() => setShowAssignForm(false)} />
      )}

      <LoanTable
        loans={loans}
        canManage={canManage}
        onApprove={handleApprove}
        onReject={handleReject}
        onReturn={handleReturn}
      />
    </div>
  );
}
