// ============================================
// UTILITÁRIOS DE EXPORTAÇÃO (CSV E EXCEL)
// ============================================

interface Column {
  key: string;
  label: string;
}

/**
 * Exporta dados para CSV
 */
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string,
  columns: Column[]
): void {
  if (data.length === 0) {
    console.warn('Nenhum dado para exportar');
    return;
  }

  // Criar cabeçalho
  const headers = columns.map(col => col.label).join(',');

  // Criar linhas
  const rows = data.map(item => {
    return columns
      .map(col => {
        const value = item[col.key];
        // Escapar vírgulas e aspas
        const stringValue = String(value ?? '');
        return stringValue.includes(',') || stringValue.includes('"')
          ? `"${stringValue.replace(/"/g, '""')}"`
          : stringValue;
      })
      .join(',');
  });

  // Combinar tudo
  const csv = [headers, ...rows].join('\n');

  // Criar blob e fazer download
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Exporta dados para Excel (formato simplificado usando HTML)
 */
export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  filename: string,
  columns: Column[]
): void {
  if (data.length === 0) {
    console.warn('Nenhum dado para exportar');
    return;
  }

  // Criar tabela HTML
  let html = '<table>';

  // Cabeçalho
  html += '<thead><tr>';
  columns.forEach(col => {
    html += `<th>${col.label}</th>`;
  });
  html += '</tr></thead>';

  // Corpo
  html += '<tbody>';
  data.forEach(item => {
    html += '<tr>';
    columns.forEach(col => {
      html += `<td>${item[col.key] ?? ''}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';

  // Criar blob do tipo Excel
  const blob = new Blob([html], {
    type: 'application/vnd.ms-excel',
  });

  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.xls`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Formata número para moeda brasileira
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

/**
 * Formata data para padrão brasileiro
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('pt-BR');
}