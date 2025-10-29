// زیرنویس SRT را اینجا وارد کنید
const srtContent = `1
00:00:00,610 --> 00:00:01,520
[Music]

2
00:00:01,520 --> 00:00:03,600
welcome to the complete python Mastery

3
00:00:03,600 --> 00:00:05,120
course in this course you're going to`;

// =============================
// 🔹 تابع پارس کردن فایل SRT
// =============================
function parseSRT(srt) {
  const lines = srt.trim().split('\n');
  const subtitles = [];
  let i = 0;

  while (i < lines.length) {
    // خط شماره زیرنویس
    if (lines[i].trim() && !lines[i].includes('-->')) {
      const number = parseInt(lines[i].trim());
      i++;

      // خط زمان
      if (lines[i] && lines[i].includes('-->')) {
        const timeLine = lines[i].trim();
        const [startTime, endTime] = timeLine.split('-->').map(t => t.trim());
        i++;

        // خطوط متن
        let text = '';
        while (i < lines.length && lines[i].trim() && !lines[i].includes('-->')) {
          text += (text ? '\n' : '') + lines[i].trim();
          i++;
        }

        subtitles.push({
          number,
          startTime,
          endTime,
          text
        });
      }
    }
    i++;
  }

  return subtitles;
}

// =============================
// 🔹 تبدیل فرمت زمان از SRT به فرمت سایت
//  از 00:00:05,520 به 0:00:05.52
// =============================
function convertTimeFormat(srtTime) {
  let [time, ms] = srtTime.split(',');
  time = time.replace(/^0/, '');
  ms = ms.substring(0, 2);
  return `${time}.${ms}`;
}

// =============================
// 🔹 آماده‌سازی داده‌ها
// =============================
const subtitles = parseSRT(srtContent).map(sub => ({
  ...sub,
  startTime: convertTimeFormat(sub.startTime),
  endTime: convertTimeFormat(sub.endTime)
}));

console.log('🎬 زیرنویس‌های پردازش‌شده:', subtitles.length);
console.table(subtitles.slice(0, 5)); // فقط ۵ مورد اول برای پیش‌نمایش

// =============================
// 🔹 انتخاب فیلدهای صفحه
// =============================
const textareas = document.querySelectorAll("textarea");
const startTimes = document.querySelectorAll(".sub-time-start");
const endTimes = document.querySelectorAll(".sub-time-end");

// =============================
// 🔹 تابع اصلی برای پر کردن زیرنویس‌ها
//   (با کنترل سرعت و batch processing)
// =============================
async function fillSubtitles(subtitles) {
  let successCount = 0;
  const failedItems = [];

  for (let index = 0; index < subtitles.length; index++) {
    const sub = subtitles[index];
    let success = false;

    if (textareas[index]) {
      textareas[index].value = sub.text;
      textareas[index].dispatchEvent(new Event('input', { bubbles: true }));
      success = true;
    }

    if (startTimes[index]) {
      startTimes[index].value = sub.startTime;
      startTimes[index].dispatchEvent(new Event('input', { bubbles: true }));
      success = true;
    }

    if (endTimes[index]) {
      endTimes[index].value = sub.endTime;
      endTimes[index].dispatchEvent(new Event('input', { bubbles: true }));
      success = true;
    }

    if (success) successCount++;
    else failedItems.push(sub);

    // 🔸 تاخیر 1 میلی‌ثانیه برای کاهش فشار روی DOM
    if (index % 10 === 0) {
      await new Promise(res => setTimeout(res, 1));
    }
  }

  console.log(`✅ ${successCount} زیرنویس با موفقیت وارد شد`);
  console.log(`❌ ${failedItems.length} مورد ناموفق بود`);
  if (failedItems.length) console.log('🧩 آیتم‌های ناموفق:', failedItems);
}


// =============================
// 🔹 اجرای تابع
// =============================
fillSubtitles(subtitles);
