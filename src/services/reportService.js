import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { formatCurrency, formatDate } from '../utils/format';

function escapeHtml(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function montarHtml({ transacoes, receitas, despesas, nome }) {
  const saldo = receitas - despesas;
  const emitidoEm = new Date().toLocaleDateString('pt-BR');

  const linhas = transacoes
    .map((item) => {
      const receita = item.tipo === 'receita';
      return `
        <tr>
          <td>${formatDate(item.data)}</td>
          <td>${escapeHtml(item.descricao)}</td>
          <td>${escapeHtml(item.categorias?.nome || '—')}</td>
          <td class="valor ${receita ? 'in' : 'out'}">
            ${receita ? '+' : '−'} ${formatCurrency(item.valor)}
          </td>
        </tr>`;
    })
    .join('');

  return `
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        * { box-sizing: border-box; }
        body { font-family: -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
               color: #1B2536; padding: 36px; }
        header { display: flex; justify-content: space-between; align-items: flex-end;
                 border-bottom: 2px solid #1B2536; padding-bottom: 14px; }
        h1 { margin: 0; font-size: 26px; letter-spacing: -0.5px; }
        header p { margin: 4px 0 0; color: #5A6274; font-size: 12px; }
        .resumo { display: flex; gap: 12px; margin: 24px 0; }
        .box { flex: 1; border: 1px solid #E5DFD5; border-radius: 10px; padding: 14px; }
        .box span { display: block; font-size: 11px; color: #8C919E; text-transform: uppercase;
                    letter-spacing: 0.8px; }
        .box strong { display: block; font-size: 18px; margin-top: 6px; }
        .box.saldo { background: #1B2536; color: #fff; border-color: #1B2536; }
        .box.saldo span { color: #A9B1C0; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th { text-align: left; color: #8C919E; font-weight: 600; text-transform: uppercase;
             font-size: 10px; letter-spacing: 0.8px; padding: 8px 6px; border-bottom: 1px solid #E5DFD5; }
        td { padding: 10px 6px; border-bottom: 1px solid #F0ECE5; }
        .valor { text-align: right; white-space: nowrap; font-weight: 600; }
        th:last-child { text-align: right; }
        .in { color: #2F7A59; }
        .out { color: #B0533B; }
        footer { margin-top: 28px; font-size: 10px; color: #8C919E; text-align: center; }
      </style>
    </head>
    <body>
      <header>
        <div>
          <h1>Meu Bolso</h1>
          <p>Relatório financeiro${nome ? ` de ${escapeHtml(nome)}` : ''}</p>
        </div>
        <p>Emitido em ${emitidoEm}</p>
      </header>

      <section class="resumo">
        <div class="box saldo"><span>Saldo</span><strong>${formatCurrency(saldo)}</strong></div>
        <div class="box"><span>Receitas</span><strong class="in">${formatCurrency(receitas)}</strong></div>
        <div class="box"><span>Despesas</span><strong class="out">${formatCurrency(despesas)}</strong></div>
      </section>

      <table>
        <thead>
          <tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Valor</th></tr>
        </thead>
        <tbody>${linhas}</tbody>
      </table>

      <footer>${transacoes.length} lançamento(s)</footer>
    </body>
  </html>`;
}

export async function generatePdf(dados) {
  const html = montarHtml(dados);

  // no navegador o printToFileAsync não gera arquivo, então abre a janela de impressão
  if (Platform.OS === 'web') {
    await Print.printAsync({ html });
    return null;
  }

  const { uri } = await Print.printToFileAsync({ html });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Relatório Meu Bolso',
      UTI: 'com.adobe.pdf',
    });
  }

  return uri;
}
