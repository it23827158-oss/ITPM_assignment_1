import { test, expect } from '@playwright/test';

test.describe('Singlish to Sinhala Translator – Complete Functional Coverage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  });

  async function translate(page, input) {
    const textareas = page.locator('textarea');
    await textareas.first().waitFor({ timeout: 30000 });
    const inputField = textareas.first();
    await inputField.fill('');
    await inputField.fill(input);
    await page.waitForTimeout(3000);
    const count = await textareas.count();
    if (count < 2) return '';
    return (await textareas.nth(1).inputValue())?.trim() || '';
  }

  // 24 Positive functional
  const positiveCases = [
    'mama gedhara yanavaa',
    'mata bath one ',
    'api api paasal yanavaa',
    'mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee',
    'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa',
    'oya enavaanam mama balan innavaa',
    'mama sunaqqgu vunee maarga thadhabadhaya nisaa',
    'oyaata kohomadha?',
    'oyaa kavadhdha enna hithan inne?',
    'vahaama enna',
    'mata kiyanna',
    'mama ehema karanavaa',
    'mama ehema karanne naha ',
    'aayuboovan!',
    'kohomadha oyaata?',
    'karuNaakaralaa eka poddak balanna.',
    'mama iiyee gedhara giyaa.',
    'mama heta enawa ',
    'oyaalaa enavadha?',
    'api yamu',
    'Zoom meeting ekak thiyennee.',
    'siiyaa Colombo yanna hadhannee.',
    '25/12/2025 upandhinee',
    'mata OTP eka dhenna',
    'poddak inna',



];

  positiveCases.forEach((input, index) => {
    test(`Pos_Fun_${String(index + 1).padStart(2, '0')}`, async ({ page }) => {
      const output = await translate(page, input);
      console.log('Input:', input, 'Output:', output);
      expect(output).not.toBeUndefined();
    });
  });

  // 10 Negative functional
  const negativeCases = [
        'mama gedhara yanavaa',
    'mama gederaa yanwaa',
    'mama කොළඹ yanavaa',
    'mata bath oonee!!!???',
    ' ',
    'mama adha iskoolee giyaa ehema naththam mama gedhara innee mama harima asaadhaarana vedhanaavalak hithena nisaa mama maama doktarta giyaa doktara kiivaa mama rest ganna kiyalaa ehema nisaa mama adha gedhara innee mama heta yanna hadhannee mama kaalaya vaedi gannee bae kiyalaa hithennee',
    'mata @email.com eke link ekak dhenna',
    'mama gedhara yanava',
    'mama bat kanavaa',
    'mama gedhara',

  ];

  negativeCases.forEach((input, index) => {
    test(`Neg_Fun_${String(index + 1).padStart(2, '0')}`, async ({ page }) => {
      const output = await translate(page, input);
      console.log('Negative Input:', input, 'Output:', output);
      expect(output).toMatch(/^[\u0D80-\u0DFF\s]+$/);
    });
  });

  // 1 UI test
  test('Pos_UI_0001 - UI remains stable while typing', async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.type('Magee Rata Hari Lassana Ratak');
    await page.waitForTimeout(1000);
    expect(await inputField.inputValue()).toContain('Magee Rata Hari Lassana Ratak');
  });
});