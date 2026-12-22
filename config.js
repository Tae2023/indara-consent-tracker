// การตั้งค่าเชื่อมต่อ Google Apps Script Web App
// หลังจาก Deploy Google Apps Script (ไฟล์ gas/Code.gs) ภายใต้บัญชี nkawalasoot@gmail.com แล้ว
// ให้นำ Web App URL (https://script.google.com/macros/s/.../exec) มาวางด้านล่างนี้
// หากเว้นว่างไว้ ระบบจะทำงานใน "โหมดทดลอง (Demo Mode)" โดยเก็บข้อมูลไว้ในเบราว์เซอร์ (localStorage)

window.APP_CONFIG = {
  GAS_WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbyylXWswJnWVz_ZSZ8FYit1g1lI08-oMFrQbhazA3Iowz7gDelSJLGGKt_wN9gq752E/exec',
  APP_TITLE: 'ระบบติดตามหนังสือให้ความยินยอมระยะเวลาการซ่อม',
  COMPANY_NAME: 'บริษัท อินทรประกันภัย จำกัด (มหาชน)',
  OWNER_ACCOUNT_HINT: 'nkawalasoot@gmail.com',
  OVERDUE_DAYS: 7,
  ARCHIVE_DAYS: 30,
  ALERT_TIME_LABEL: '08:30 น.',
  BACKUP_TIME_LABEL: '00:00 น.'
};
