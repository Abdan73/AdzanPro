
/**
 * Opsional: Helper untuk menyisipkan file CSS/JS terpisah jika diperlukan
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Server-Side Proxy untuk API EQuran.id v2
 * Berguna jika browser memblokir fetch langsung dari dalam iframe Google Apps Script
 */
function fetchEquranApi(endpoint, payload) {
  var baseUrl = 'https://equran.id/api/v2/shalat';
  var url = endpoint ? baseUrl + endpoint : baseUrl;
  
  var options = {
    muteHttpExceptions: true,
    contentType: 'application/json'
  };

  if (payload) {
    options.method = 'post';
    options.payload = JSON.stringify(payload);
  } else {
    options.method = 'get';
  }

  try {
    var response = UrlFetchApp.fetch(url, options);
    var code = response.getResponseCode();
    var text = response.getContentText();
    
    if (code >= 200 && code < 300) {
      return JSON.parse(text);
    }
    throw new Error('HTTP Status ' + code + ': ' + text);
  } catch (err) {
    return {
      code: 500,
      message: err.toString(),
      data: null
    };
  }
}
