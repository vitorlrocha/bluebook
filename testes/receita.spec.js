'use strict';
// Tipo de receita na ficha do medicamento (pedido do autor, 03/12/2026): selo "Receita: ..." derivado da lista da
// Portaria SVS/MS 344/1998 já indicada no campo "tarja" e da IN Anvisa 360/2025 (antimicrobianos e GLP-1).
const { test, expect, abrir } = require('./apoio');

async function abrirFicha(page, nome) {
  await page.locator('#search-input').fill(nome);
  const ids = await page.locator('#sidebar .med-item[data-id]').evaluateAll((els, n) =>
    els.filter((e) => e.querySelector('.med-item-main').firstChild.textContent.trim() === n).map((e) => e.getAttribute('data-id')), nome);
  expect(ids.length, 'medicamento na lista: ' + nome).toBeGreaterThan(0);
  await page.locator(`#sidebar .med-item[data-id="${ids[0]}"]`).click();
  await expect(page.locator('#detail h2').first()).toHaveText(nome);
}

test.describe('Tipo de receita na ficha', () => {
  test.beforeEach(async ({ page }) => { await abrir(page); });
  const casos = [
    ['Morfina', 'Receita: A — Notificação de Receita A (amarela)'],
    ['Diazepam', 'Receita: B — Notificação de Receita B (azul)'],
    ['Sertralina', 'Receita: RCE — Receita de Controle Especial (2 vias)'],
    ['Amoxicilina', 'Receita: Antimicrobiano — receita em 2 vias, retida (vale 10 dias)'],
    ['Dipirona sódica (Metamizol)', 'Receita: Isento de prescrição (MIP)'],
    ['Tramadol', 'Receita: RCE (2 vias) se até 100 mg de tramadol por unidade; acima, Notificação A (Lista A2)'],
    ['Codeína + Paracetamol', 'Receita: RCE (2 vias) se até 100 mg de codeína por unidade; acima, Notificação A (Lista A2)'],
  ];
  for (const [nome, selo] of casos) {
    test(`${nome}: ${selo}`, async ({ page }) => {
      await abrirFicha(page, nome);
      await expect(page.locator('#detail .badge-receita').first()).toHaveText(selo);
    });
  }
});

test.describe('Ajuste renal e hepático pelo FTN 2010 (etapa 1 das lacunas, 08/12/2026)', () => {
  test.beforeEach(async ({ page }) => { await abrir(page); });
  test('Nitroprussiato de sódio mostra o ajuste renal e o hepático com a fonte', async ({ page }) => {
    await abrirFicha(page, 'Nitroprussiato de sódio');
    await expect(page.locator('#detail')).toContainText('Apêndice D — Fármacos e Nefropatias');
    await expect(page.locator('#detail')).toContainText('Apêndice C — Fármacos e Hepatopatias');
  });
});

test.describe('Diluição de injetáveis pelo FTN 2010 (etapa 2 das lacunas, 08/12/2026)', () => {
  test.beforeEach(async ({ page }) => { await abrir(page); });
  test('Ceftriaxona mostra o quadro de diluição com a fonte', async ({ page }) => {
    await abrirFicha(page, 'Ceftriaxona');
    await expect(page.locator('#detail')).toContainText('Diluição e administração (injetável)');
    await expect(page.locator('#detail')).toContainText('FTN 2010, MS/Rename — aspectos farmacêuticos');
  });
});

test.describe('Interações por par do FTN 2010 na Prescrição (etapa 3 das lacunas, 08/12/2026)', () => {
  test.beforeEach(async ({ page }) => { await abrir(page); });
  test('Varfarina + amiodarona mostra a interação do Formulário', async ({ page }) => {
    test.skip(test.info().project.name !== 'computador', 'basta um tamanho de tela');
    await page.locator('.view-tab[data-mode="rx"]').click();
    for (const nome of ['Varfarina sódica', 'Amiodarona']) {
      await page.locator('#search-input').fill(nome.split(' ')[0]);
      await page.locator(`#sidebar .med-item[data-rxadd="${nome}"]`).first().click();
    }
    await expect(page.locator('#detail')).toContainText('Formulário Terapêutico Nacional 2010: Risco aumentado de hemorragia');
  });
});
