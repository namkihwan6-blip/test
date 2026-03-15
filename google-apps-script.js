const SHEET_ID = "10b61vaDVAyIGTJR2kBzZDRTvHwtqp4LwfN-UBWi6DTQ";
const SHEET_NAME = "상담신청";

function doPost(e) {
  try {
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "이름",
        "연락처",
        "관심매물유형",
        "희망지역",
        "예산범위",
        "문의사항",
        "동의",
      ]);
    }

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.name || "",
      data.phone || "",
      data.propertyType || "",
      data.region || "",
      data.budget || "",
      data.message || "",
      data.consent || "Y",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ result: "success", message: "서버가 정상 동작 중입니다." })
  ).setMimeType(ContentService.MimeType.JSON);
}
