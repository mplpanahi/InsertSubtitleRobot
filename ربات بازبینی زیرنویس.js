const srtContent = `1
00:00:00,610 --> 00:00:01,520
[Music]

2
00:00:01,520 --> 00:00:03,600
welcome to the complete python Mastery

3
00:00:03,600 --> 00:00:05,120
course in this course you're going to`;

function cleanExtraSubtitles(subtitles) {
  const textareas = Array.from(document.querySelectorAll("textarea"));
  const deleteButtons = Array.from(document.querySelectorAll(".sub-del"));

  const toDeleteIndexes = [];
  let subtitleIndex = 0;

  for (let i = 0; i < textareas.length; i++) {
    const textValue = textareas[i].value.trim();
    const subtitleValue = subtitles[subtitleIndex]?.text?.trim();

    // اگر مقدار فعلی textarea برابر با مقدار فعلی زیرنویس است → برو بعدی
    if (textValue === subtitleValue) {
      subtitleIndex++;
      continue;
    }

    // اگر برابر نبود، بررسی می‌کنیم آیا در ادامه‌ی subtitles وجود دارد
    let found = false;
    for (let j = subtitleIndex + 1; j < subtitles.length; j++) {
      if (textValue === subtitles[j].text.trim()) {
        subtitleIndex = j + 1;
        found = true;
        break;
      }
    }

    // اگر پیدا نشد، یعنی این textarea اضافی است → حذفش کن
    if (!found) {
      toDeleteIndexes.push(i);
    }
  }

  // اجرای حذف
  toDeleteIndexes.forEach((idx) => {
    deleteButtons[idx]?.click();
  });

  // گزارش نهایی
  console.log(
    `✅ ${toDeleteIndexes.length} آیتم حذف شد: [${toDeleteIndexes.join(", ")}]`
  );
}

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

const subtitles = parseSRT(srtContent)

cleanExtraSubtitles(subtitles)