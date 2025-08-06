//================================================
/*

Ambient Aurea
Bring your image to an ambient lighting effect with just one click on the button.
Copyright (C) 2018 Stefan vd
www.stefanvd.net

This program is free software; you can redistribute it and/or
modify it under the terms of the GNU General Public License
as published by the Free Software Foundation; either version 2
of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program; if not, write to the Free Software
Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA  02110-1301, USA.


To view a copy of this license, visit http://creativecommons.org/licenses/GPL/2.0/

*/
//================================================

chrome.runtime.onMessage.addListener(function request(request,sender,sendResponse){
if (request.name == "opacitysaveme") {chrome.storage.sync.set({"interval": request.value});}
else if (request.name == "imgurl") {chrome.storage.sync.set({"getimgurl": request.value});}
else if (request.name == "selector") {chrome.storage.sync.set({"getimgurl": request.value});chrome.tabs.executeScript(sender.tab.id, {file: "js/aa.js"});}
// contextmenu
else if (request.name == "contextmenuon") {checkcontextmenus();}
else if (request.name == "contextmenuoff") {removecontexmenus()}
});

chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
        if(tab.url){
        if((tab.url.match(/^http/i)||tab.url.match(/^file/i)||tab.url==browsernewtab)) {
            chrome.browserAction.setPopup({tabId : tabId, popup:''});
            if(tabId != null){
                if((new URL(tab.url)).origin==browserstore||(new URL(tab.url))==exoptionspage){
                    chrome.browserAction.setPopup({tabId : tabId, popup:'popup.html'});
                }
            }
        }
        }else{
            if(tabId != null){
            chrome.browserAction.setPopup({tabId : tabId, popup:'popup.html'});
            }
        }
});

chrome.tabs.onHighlighted.addListener(function(o) { tabId = o.tabIds[0];
    chrome.tabs.get(tabId, function(tab) {
        if(tab.url){
			if((tab.url.match(/^http/i)||tab.url.match(/^file/i)||tab.url==browsernewtab)) {
				chrome.browserAction.setPopup({tabId : tabId, popup:''});
                if(tabId != null){
                    if((new URL(tab.url)).origin==browserstore||(new URL(tab.url))==exoptionspage){
                        chrome.browserAction.setPopup({tabId : tabId, popup:'popup.html'});
                    }
				}
            }
        }else{
                if(tabId != null){
                chrome.browserAction.setPopup({tabId : tabId, popup:'popup.html'});
				}
            }
    });
});

// browser button
chrome.browserAction.onClicked.addListener(function(tabs) {
    if((tabs.url.match(/^http/i)||tabs.url.match(/^file/i)||tabs.url==browsernewtab)){
        chrome.tabs.executeScript(tabs.id, {file: "js/aaselector.js"});
    } else{
        chrome.browserAction.setPopup({tabId: tabs.id, popup:"popup.html"});
    }
});

// contextMenus
function handleAAImage(info, tab) {
  chrome.tabs.executeScript(tab.id, {file: "js/aa.js"});
}

function handleGuideMenu(info, tab) {
  window.open(linkguide, "_blank");
}

function handleDevelopMenu(info, tab) {
  window.open(donatewebsite, "_blank");
}

function handleRateMenu(info, tab) {
  window.open(writereview, "_blank");
}

function handleShareMenu(info, tab) {
  window.open(ambientaureawebsite, "_blank");
}

function handleShareEmail(info, tab) {
  window.open("mailto:youremail?subject=Ambient Aurea extension&body=Hé, This is amazing. I just tried today this Ambient Aurea Browser extension"+ambientaureaproduct+"", "_blank");
}

function handleShareTwitter(info, tab) {
  var sambientaureaproductcodeurl = encodeURIComponent("The Best and Amazing Ambient Aurea Browser extension "+ambientaureaproduct+" @ambientaurea");
  window.open("https://twitter.com/home?status="+sambientaureaproductcodeurl+"", "_blank");
}

function handleShareFacebook(info, tab) {
  window.open("https://www.facebook.com/sharer/sharer.php?u="+ambientaureaproduct, "_blank");
}

function handleShareGooglePlus(info, tab) {
  window.open("https://plus.google.com/share?url="+ambientaureaproduct, "_blank");
}

const contextMenuHandlers = {
  "aaimage": handleAAImage,
  "totlguideemenu": handleGuideMenu,
  "totldevelopmenu": handleDevelopMenu,
  "totlratemenu": handleRateMenu,
  "totlsharemenu": handleShareMenu,
  "totlshareemail": handleShareEmail,
  "totlsharetwitter": handleShareTwitter,
  "totlsharefacebook": handleShareFacebook,
  "totlsharegoogleplus": handleShareGooglePlus
};

function onClickHandler(info, tab) {
  if (info.menuItemId in contextMenuHandlers) {
    contextMenuHandlers[info.menuItemId](info, tab);
  }
}

// check to remove all contextmenus
chrome.contextMenus.removeAll(function() {
//console.log("contextMenus.removeAll callback");
});

// pageaction
function createContextMenus() {
  const contextMenuData = [
    { id: "totlguideemenu", title: "sharemenuwelcomeguidetitle" },
    { id: "totldevelopmenu", title: "sharemenudonatetitle" },
    { id: "totlratemenu", title: "sharemenuratetitle" },
    {
      id: "totlsharemenu",
      title: "sharemenusharetitle",
      children: [
        { id: "totlshareemail", title: "sharemenutellafriend" },
        { id: "totlsharetwitter", title: "sharemenusendatweet" },
        { id: "totlsharefacebook", title: "sharemenupostonfacebook" },
        { id: "totlsharegoogleplus", title: "sharemenupostongoogleplus" },
      ],
    },
  ];

  const contexts = ["page_action", "browser_action"];

  for (const item of contextMenuData) {
    const title = chrome.i18n.getMessage(item.title);
    chrome.contextMenus.create({
      id: item.id,
      title: title,
      contexts: contexts,
    });

    if (item.children) {
      for (const child of item.children) {
        const childTitle = chrome.i18n.getMessage(child.title);
        chrome.contextMenus.create({
          id: child.id,
          title: childTitle,
          contexts: contexts,
          parentId: item.id,
        });
      }
    }
  }
}

createContextMenus();

chrome.storage.sync.get(['contextmenus'], function(items){
    if(items['contextmenus']){checkcontextmenus();}
});

chrome.contextMenus.onClicked.addListener(onClickHandler);

// context menu for page and video
var menupage = null;
var contextmenuadded = false;
var contextarraypage = [];

function checkcontextmenus(){
    if(contextmenuadded == false){
    contextmenuadded = true;

    // page
    var contexts = ["image"];
        for (var i = 0; i < contexts.length; i++){
        var context = contexts[i];
        var imagetitle = chrome.i18n.getMessage("imagetitle");
        menupage = chrome.contextMenus.create({"title": imagetitle, "type":"normal", "id": "aaimage", "contexts":[context]});
        contextarraypage.push(menupage); 
        }
    }
}

function removecontexmenus(){
    if (contextarraypage.length > 0) {
        for (var i=0;i<contextarraypage.length;i++) {
            if (contextarraypage[i] === undefined || contextarraypage[i] === null){}else{
            chrome.contextMenus.remove(contextarraypage[i]);
            }
        }
    }
    contextarraypage = [];
    contextmenuadded = false;
}

chrome.storage.onChanged.addListener(function(changes, namespace) {
   for (key in changes) {
          var storageChange = changes[key];
          if(changes['contextmenu']){if(changes['contextmenu'].newValue == true){checkcontextmenus()}else{removecontexmenus()}}
    }
})

chrome.runtime.setUninstallURL(linkuninstall);

chrome.storage.sync.get(['firstRun'], function(chromeset){
if ((chromeset["firstRun"]!="false") && (chromeset["firstRun"]!=false)){
  chrome.tabs.create({url: linkwelcomepage, active:true});
  chrome.tabs.create({url: linkguide, active:false});
  var crrinstall = new Date().getTime();
  chrome.storage.sync.set({"firstRun": false, "version": "2.0", "firstDate": crrinstall});
}
});