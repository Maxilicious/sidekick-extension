function $(id) { return document.getElementById(id); }
// Install on www.stefanvd.net
if (window.location.href.match(/http:\/\/(.*stefanvd\.net\/.*|www\.stefanvd\.net\/.*\/.*)/i)){
	if ($('ambient-aurea-chrome-install-button')) {
		$('ambient-aurea-chrome-install-button').style.display = 'none';
		$('ambient-aurea-chrome-thanks-button').style.display = 'block';
	}
}
fetch(chrome.runtime.getURL('constants.json'))
  .then((response) => response.json())
  .then((constants) => {
    for (const key in constants) {
      window[key] = constants[key];
    }
  });