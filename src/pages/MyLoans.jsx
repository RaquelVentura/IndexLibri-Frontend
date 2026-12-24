import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import http from '../api/http';
import { countDays, daysUntil, longDate, shortDate } from '../api/dates.js';
import { errorMessage } from '../api/errors.js';
import BookLine from '../components/BookLine.jsx';
import Cover from '../components/Cover.jsx';
import LoanStatus from '../components/LoanStatus.jsx';
import Pagination from '../components/Pagination.jsx';
import usePaginatedList from '../hooks/usePaginatedList.js';

function describe(loan) {
  if (loan.status === 'solicitado') {
    return ['La biblioteca todavía no responde', `Enviada el ${longDate(loan.loan_date)}`];
  }

  const days = daysUntil(loan.due_date);
  if (days < 0) {
    return [`Debías devolverlo el ${longDate(loan.due_date)}`, `${countDays(-days)} de atraso`];
  }
  return [
    `Devuélvelo antes del ${longDate(loan.due_date)}`,
    days === 0 ? 'Se devuelve hoy' : `${days === 1 ? 'Queda' : 'Quedan'} ${countDays(days)}`,
  ];
}

export default function MyLoans() {
  const [active, setActive] = useState(null);
  const [activeError, setActiveError] = useState('');
  const { items: past, meta, error, setPage } = usePaginatedList('/loans', { status: 'devuelto,cancelado' });

  useEffect(() => {
    http
      .get('/loans', { params: { status: 'solicitado,prestado,atrasado' } })
      .then(({ data }) => setActive(data.data))
      .catch((err) => setActiveError(errorMessage(err)));
  }, []);

  return (
    <main className="page">
      <h1>Mis préstamos</h1>
      {(activeError || error) && <p className="alert alert-error" role="alert">{activeError || error}</p>}
      {active?.length === 0 && (
        <p className="empty">
          No tienes libros prestados. <Link to="/" state={{ home: true }}>Busca uno en el catálogo.</Link>
        </p>
      )}

      <div className="loan-cards">
        {active?.map((loan) => {
          const [text, detail] = describe(loan);
          return (
            <article key={loan.id} className="panel loan-card">
              <Cover book={loan.book} decorative />
              <div>
                <h2><Link to={`/libros/${loan.book.id}`}>{loan.book.title}</Link></h2>
                <p className="muted">{loan.book.author}</p>
                <LoanStatus status={loan.status} />
                <p className="loan-card-text">
                  {text}
                  <strong>{detail}</strong>
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {past.length > 0 && (
        <>
          <h2 className="section-title">Anteriores</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Libro</th>
                <th>Préstamo</th>
                <th>Devolución</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {past.map((loan) => (
                <tr key={loan.id}>
                  <td className="cell-main"><BookLine book={loan.book} /></td>
                  <td className="cell-wide">{shortDate(loan.loan_date)}</td>
                  <td>{shortDate(loan.return_date) || 'No se prestó'}</td>
                  <td><LoanStatus status={loan.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination meta={meta} onChange={setPage} />
        </>
      )}
    </main>
  );
}
