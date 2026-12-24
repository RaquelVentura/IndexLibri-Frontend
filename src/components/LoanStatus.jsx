const STATUS = {
  solicitado: ['Solicitado', 'mark-info'],
  prestado: ['Prestado', ''],
  atrasado: ['Atrasado', 'mark-warn'],
  devuelto: ['Devuelto', 'mark-muted'],
  cancelado: ['Cancelado', 'mark-muted'],
};

export default function LoanStatus({ status }) {
  const [label, className] = STATUS[status] ?? [status, ''];
  return <span className={`mark ${className}`}>{label}</span>;
}
