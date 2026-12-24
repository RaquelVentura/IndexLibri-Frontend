const STATUS_LABELS = {
  solicitado: 'Solicitado',
  prestado: 'Prestado',
  devuelto: 'Devuelto',
  atrasado: 'Atrasado',
  cancelado: 'Cancelado',
};

export default function LoanTable({ loans, canManage, onApprove, onReject, onReturn }) {
  return (
    <table className="loan-table">
      <thead>
        <tr>
          <th>Libro</th>
          <th>Usuario</th>
          <th>Fecha préstamo</th>
          <th>Fecha límite</th>
          <th>Estado</th>
          {canManage && <th>Acción</th>}
        </tr>
      </thead>
      <tbody>
        {loans.map((loan) => (
          <tr key={loan.id}>
            <td>{loan.book.title}</td>
            <td>{loan.user.name}</td>
            <td>{loan.loan_date}</td>
            <td>{loan.due_date}</td>
            <td className={`status status-${loan.status}`}>{STATUS_LABELS[loan.status] ?? loan.status}</td>
            {canManage && (
              <td>
                {loan.status === 'solicitado' && (
                  <>
                    <button className="btn-success" onClick={() => onApprove(loan.id)}>
                      Aprobar
                    </button>
                    <button className="btn-danger" onClick={() => onReject(loan.id)}>
                      Rechazar
                    </button>
                  </>
                )}
                {(loan.status === 'prestado' || loan.status === 'atrasado') && (
                  <button onClick={() => onReturn(loan.id)}>Marcar devuelto</button>
                )}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
