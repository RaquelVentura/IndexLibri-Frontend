export const CONDITIONS = [
  ['como_nuevo', 'Como nuevo'],
  ['bueno', 'Bueno'],
  ['desgastado', 'Con desgaste'],
  ['rayado', 'Rayado'],
  ['roto', 'Roto'],
];

// "Rayado (página 12)". Sin estado, el préstamo es anterior a este registro
export function describeCondition(condition, notes) {
  const label = CONDITIONS.find(([value]) => value === condition)?.[1] ?? 'Sin revisar';
  return notes ? `${label} (${notes})` : label;
}
