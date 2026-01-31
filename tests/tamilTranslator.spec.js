
const { test, expect } = require('@playwright/test');

test.describe('IT3040 – Assignment 1 | Thanglish → Tamil', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
  });

  // POSITIVE CASE: Testing actual conversion
  test('Pos_Fun_001', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('kaalai vanakkam '); 
    await expect(input).toHaveValue(/காலை வணக்கம்/);
  });

  test('Pos_Fun_002', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('neenga eppo varuveenga? '); 
    await expect(input).toHaveValue(/நீங்க எப்போ வருவீங்க?/);
  });

  test('Pos_Fun_003', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('konjam wait pannunga '); 
    await expect(input).toHaveValue(/கொஞ்சம் வெயிட் பண்ணுங்க /);
  });

  test('Pos_Fun_004', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('naan varala '); 
    await expect(input).toHaveValue(/நான் வரல/);
  });

  test('Pos_Fun_005', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('sari sari '); 
    await expect(input).toHaveValue(/சரி சரி/);
  });

  test('Pos_Fun_006', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('nee romba stress edukka vendam, konjam relax pannnu '); 
    await expect(input).toHaveValue(/நீ ரொம்ப ஸ்ட்ரெஸ் எடுக்க வேண்டாம், கொஞ்சம் ரிலாக்ஸ் பண்ணு/);
  });

  test('Pos_Fun_007', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('mazhai vandhaa naan veetla iruppen '); 
    await expect(input).toHaveValue(/மழை வந்தா நான் வீட்ல இருப்பேன்/);
  });

  test('Pos_Fun_008', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('indha idea mass aa irukku '); 
    await expect(input).toHaveValue(/இந்த ஐடியா மாஸ் ஆ இருக்கு/);
  });

  test('Pos_Fun_009', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('indha file enekite thango '); 
    await expect(input).toHaveValue(/இந்த பைலை ஏனெக்கிட்டே தாங்கோ/);
  });

  test('Pos_Fun_010', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('enakku romba sandhosham '); 
    await expect(input).toHaveValue(/எனக்கு ரொம்ப சந்தோஷம்/);
  });

  test('Pos_Fun_011', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('romba kashtama irukku '); 
    await expect(input).toHaveValue(/ரொம்ப கஷ்டமா இருக்கு/);
  });

  test('Pos_Fun_012', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('naan pogalaama? '); 
    await expect(input).toHaveValue(/நான் போகலாமா?/);
  });

  test('Pos_Fun_013', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('marakkaama call pannnu '); 
    await expect(input).toHaveValue(/மறக்காம கால் பண்ணு/);
  });

  test('Pos_Fun_014', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('sorry lateahidichi '); 
    await expect(input).toHaveValue(/சாரி லேட்டாயிடிச்சி/);
  });

  test('Pos_Fun_015', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('indaiki romba veyil '); 
    await expect(input).toHaveValue(/இண்டைக்கி ரொம்ப வெயில்/);
  });

  test('Pos_Fun_016', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('indha mobile andha model-vida better '); 
    await expect(input).toHaveValue(/இந்த மொபைல் அந்த மாடல்-விட பெட்டெர்/);
  });

  test('Pos_Fun_017', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('naangal netru vilaiyada ponom angu niraya pillaikal iruntharkal '); 
    await expect(input).toHaveValue(/நாங்கள் நேற்று விளையாட போனோம் அங்கு நிறைய பிள்ளைகள் இருந்தார்கள்/);
  });

  test('Pos_Fun_018', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('nee enakku help pannina romba help aah irunthichi '); 
    await expect(input).toHaveValue(/நீ எனக்கு ஹெல்ப் பண்ணின ரொம்ப ஹெல்ப் ஆஹ் இருந்திச்சி/);
  });

  test('Pos_Fun_019', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('naan indaiki office poren, meeting nalla pogum '); 
    await expect(input).toHaveValue(/நான் இண்டைக்கி ஆபீஸ் போறேன், மீட்டிங் நல்ல போகும்/);
  });

  test('Pos_Fun_020', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('amma samayal senja sapadu romba taste aah irukku ');
    await expect(input).toHaveValue(/அம்மா சமையல் செஞ்ச சாப்பாடு ரொம்ப டேஸ்ட் ஆஹ் இருக்கு/);
  });


  test('Pos_Fun_021', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('enga school pillaikal evening park la meet panninom '); 
    await expect(input).toHaveValue(/எங்க ஸ்கூல் பிள்ளைகள் ஈவினிங் பார்க் ல மீட் பண்ணினோம்/);
  });

  test('Pos_Fun_022', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('naan whatsapp la message anupinen, reply vanthidichi ');
    await expect(input).toHaveValue(/நான் வாட்ஸாப்ப் ல மெசேஜ் அனுப்பினேன், ரிப்ளை வந்துடிச்சி/);
  });

  test('Pos_Fun_023', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('padam semma super aah irunthichi '); 
    await expect(input).toHaveValue(/படம் செம்ம சூப்பர் ஆஹ் இருந்திச்சி/);
  });

    test('Pos_Fun_024', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('intha mathiri velai seithaa confidence varum '); 
    await expect(input).toHaveValue(/இந்த மாதிரி வேலை செய்தா கோணபிடென்ஸ் வரும்/);
  });

  // UI CASE: Testing real-time update
  /*test('Pos_UI_001 - Real-time conversion trigger', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('naan ');
    await page.waitForTimeout(1500);
    
    
    const value = await input.inputValue();
    const containsTamil = /[\u0B80-\u0BFF]/.test(value);
    expect(containsTamil).toBe(true);
  });*/
  test('Pos_UI_001 - Real-time conversion trigger', async ({ page }) => {
  const input = page.locator('#transliterateTextarea');

  // 1. Type the word and explicitly press Space to trigger conversion
  await input.pressSequentially('naan');
  await input.press('Space'); 

  // 2. Instead of a sleep timer, use a polling assertion.
  // Playwright will retry this for up to 5 seconds until it passes.
  await expect(async () => {
    const value = await input.inputValue();
    const containsTamil = /[\u0B80-\u0BFF]/.test(value);
    expect(containsTamil).toBe(true);
  }).toPass(); 
  
  // Note: .toPass() is a great way to handle logic-based checks 
  // without using hard timeouts.
});

 
  test('Neg_Fun_001', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('nalaiki 2 manikku povom ');
    await expect(input).toHaveValue('நாளைக்கி 2  மணிக்கு போவோம்');
  });

  test('Neg_Fun_002', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('indha  website romba slow ah irukku ');
    await expect(input).toHaveValue('இந்த வெப்சைட் ரொம்ப ஸ்லொவ் ஆஹ் இருக்கு');
  });

  test('Neg_Fun_003', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('exam-hall AC work aagala ');
    await expect(input).toHaveValue('எக்ஸாம் ஹால் AC வெர்க் ஆகல');
  });

  test('Neg_Fun_004', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('@n$ee%nga$ ');
    await expect(input).toHaveValue('நீங்க');
  });

  test('Neg_Fun_005', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('Naangel nuwara eliya senrom ');
    await expect(input).toHaveValue('நாங்கள் நுவரெலியா சென்றோம்');
  });

  test('Neg_Fun_006', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('netru 1200 LKR panam petren ');
    await expect(input).toHaveValue('நேற்று 1200 LKR பணம் பெற்றேன்');
  });

  test('Neg_Fun_007', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('enethu vaakana ilakkam AKB 1551 ');
    await expect(input).toHaveValue('எனது வாகன இலக்கம் AKB 1551');
  });

  test('Neg_Fun_008', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('BMW oru german car');
    await expect(input).toHaveValue('BMW ஒரு ஜேர்மன் கார்');
  });

  test('Neg_Fun_009', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('nan unnuden irukuren');
    await expect(input).toHaveValue('நான் உன்னுடன் இருக்குறேன்');
  });

  test('Neg_Fun_010', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('cinema yarukuthan pidikathuu?');
    await expect(input).toHaveValue('சினிமா யாருக்குத்தான் பிடிக்காது?');
  });

});

