function doPost(e) {
  const { secret, name, phone, attendance } = JSON.parse(e.postData.contents);
  const settings = PropertiesService.getScriptProperties();
  const json = ok => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
  if (!secret || secret !== settings.getProperty('RSVP_SECRET')) return json(false);
  const digits = phone.replace(/^\+/, '');
  const contact = digits.length === 10 ? '91' + digits : digits;
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    const sheet = SpreadsheetApp.openById(settings.getProperty('SHEET_ID')).getSheetByName('RSVP');
    if (!sheet.getLastRow()) sheet.appendRow(['Updated', 'Guest', 'Phone', 'Attending']);
    const last = sheet.getLastRow();
    const phones = last > 1 ? sheet.getRange(2, 3, last - 1, 1).getDisplayValues() : [];
    const index = phones.findIndex(row => row[0] === '+' + contact);
    const row = index < 0 ? last + 1 : index + 2;
    sheet.getRange(row, 1, 1, 4).setValues([[new Date(), "'" + name, "'+" + contact, attendance]]);
    SpreadsheetApp.flush();
    return json(true);
  } finally {
    lock.releaseLock();
  }
}
