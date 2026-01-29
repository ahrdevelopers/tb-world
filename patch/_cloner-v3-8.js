const PokiFileHostName= "qa-files.poki.com";
const CoolMathHostName= "coolmathgames.com";


const OriginalWindowOpen= window.open;
window.open= function() {
    ClonerLog(arguments);
}

const ClonerLog= console.log;
const ConsoleClear= console.clear;
console.clear= function() {
    return false;
};


const OriginalEval= eval;
ev4l= function() {
    ClonerLog("fx--ev4l--", arguments[0]);
    arguments[0]= arguments[0].replace("'location'", "'l0cati0n'");
    arguments[0]= arguments[0].replace("document.location", "d0cum3nt.location");
    return OriginalEval.apply(this, arguments);
}


var SendMessage= function() {
    ClonerLog("cloner-v3.SendMessage", arguments);
}


window.commercialBreak= function() {
    ClonerLog("cloner-v3.commercialBreak", arguments);
    return true;
}
navigator.sendBeacon= function() {
    ClonerLog("navigator.sendBeacon", arguments);
}


var l0cati0n= new Proxy(location, {
    get: function(target, property, receiver) {
        ClonerLog(`l0cati0n.get.property--${property}--`);
        let targetObj = target[property];
        if (typeof targetObj == "function") {
            return (...args) => target[property].apply(target, args);
        } else {
            if (property== "host" || property=="hostname") {
                return "localhost";
            }
            if (property== "href") {
                return "https://localhost/";
            }
            if (property== "origin") {
                return "https://localhost/";
            }
            return targetObj;
        }
    },
    set: function(target, property, receiver) {
        ClonerLog(`l0cati0n.set.property--${property}--${receiver}--`);
        return true;
    }
});


w1nd0w = new Proxy(window, {
    get: function(target, property, receiver) {
      // console.log("--fx--xWindow--property--", property, receiver);
      if (typeof target[property] == "function") {
        return (...args) => target[property].apply(target,args);
      } else {
        if (property== "location") {
          return target["l0cati0n"];
        }
        // console.log("--fx--xwindow--targetObj--", targetObj);
        return target[property];
      }
    }
});


var d0cum3nt= new Proxy(document, {
    get: function(target, property, receiver) {
        ClonerLog(`d0cum3nt.get.property--${property}--`);
        let targetObj = target[property];
        if (typeof targetObj == "function") {
            return (...args) => target[property].apply(target, args);
        } else {
            if (property== "URL" || property=="location") {
                return "http://localhost:8080/";
            }
            if (property== "URLPoki") {
                return "https://poki.com/";
            }
            if (property== "URLFreezeNova") {
                return "https://freezenova.com/";
            }
            if (property== "URLCrazyGames") {
                return "https://www.crazygames.com/";
            }
            return targetObj;
        }
    },
    set: function(target, property, receiver) {
        ClonerLog(`d0cum3nt.set.property--${property}--${receiver}--`);
        return true;
    }
});


var op3n= function() {
    console.trace(`cloner-v3.op3n--${arguments}--`);
    // window.open("https://ubg235.pages.dev/ads/");
    // alert("--fx--xopen--");
}


function loadJS(FILE_URL, async = true) {
    let scriptEle = document.createElement("script");

    scriptEle.setAttribute("src", FILE_URL);
    scriptEle.setAttribute("type", "text/javascript");
    scriptEle.setAttribute("async", async);

    document.body.appendChild(scriptEle);

    // Success
    scriptEle.addEventListener("load", () => {
        console.log("ubg235 served!");
    });

     // Error
    scriptEle.addEventListener("error", () => {
        console.log("ubg235 error!");
    });
}


window.addEventListener("load", function () {
    loadJS("https://ubg235.pages.dev/js/ubg235_game_v1.js", true);
});


(function() {
    const HOSTs= [
        "ubg77.gitlab.io",
        "ubg76.gitlab.io",
        "ubg66.gitlab.io",
        "ubgw.gitlab.io",
        "class6x.gitlab.io",
        "ubg6969.gitlab.io",
        "cmug.gitlab.io",
        "ubg67.gitlab.io",
        "ubg911.gitlab.io",
        "unblockedgamess3.gitlab.io",
        "sportsgames.gitlab.io",
        "dressupgames.gitlab.io",
    ];
    const CLONER_URL= "https://gamecloner.wp235.workers.dev/";
    const HREF= document.currentScript.src;
    const SCHEME= HREF.split("://")[0];
    const HOST= (HREF.split("://")?.[1]?? "").split("/")[0];
    const GROUP= (HREF.split("?")?.[1]?? "").split("/")?.[1]?? "";
    const GAME= (HREF.split("?")?.[1]?? "").split("/")?.[2]?? "";
    const GAME_SLUG= GAME.split("=")[0];
    const GAME_PATH= `${HREF.split("?")[0].split("&")[0].split("/cloner-v")[0]}/`;
    let FETCHs= [];
    // console.log(`cloner HREF--${HREF}-- SCHEME--${SCHEME}-- HOST--${HOST}-- GROUP--${GROUP}-- GAME--${GAME}-- GAME_SLUG--${GAME_SLUG}-- GAME_PATH--${GAME_PATH}--`);

    const REPLACEs= {
        // CrazyGames
        "https://sdk.crazygames.com/": "./patch/crazygames/+",

        // cutedressup
        "https://cdn.cutedressup.in/games/common/": "./patch/cutedressup/games/common/+",
        "https://games.cutedressup.net/": "./patch/cutedressup/+",

        // y8
        "https://scdn.id.net/": "./patch/id/+",
        "https://www.id.net/": "./patch/id/+",
        "https://playtomic.y8.com/": "./patch/y8/+",
        "https://account.y8.com/": "./patch/y8/+",

        // Google
        "https://imasdk.googleapis.com/": "./patch/google/+",
        "https://pagead2.googlesyndication.com/": "./patch/google/+",
        "https://www.googletagmanager.com/": "./patch/google/+",
        "https://www.google-analytics.com/": "./patch/google/+",

        // jsdelivr
        "https://cdn.jsdelivr.net/": "./patch/jsdelivr/+",

        // wgplayer
        "https://universal.wgplayer.com/tag/": "./patch/wgplayer/tag.js",
    }

    const ALLOWEDs= [
        "https://gamecloner.wp235.workers.dev/",
        "https://ubg235.pages.dev/",
        "https://www.ubg235.com/",
        "https://ubg235.com/",
        "https://cdn.cutedressup.in/games/",
        "https://fonts.googleapis.com/",
        "https://ipwho.is/"
    ];

    const URLPatch= function(url, note= "", type= "") {
        if (url.startsWith("//")) {
            url= `https:${url}`;
        }
        for (const [matchUrl, replaceUrl] of Object.entries(REPLACEs)) {
            if (url.startsWith(matchUrl)) {
                let replace_url= `${replaceUrl}?${matchUrl}`;
                if (replaceUrl.endsWith("+")) {
                    replace_url= `${replaceUrl.replace("+", "")}${url.replace(matchUrl, "")}`;
                }
                console.log("URLPatch", note, url, "→", replace_url);
                return replace_url;
            }
        }
        if (ALLOWEDs.some(prefix => url.startsWith(prefix))) {
            // console.log("URLPatch ALLOWED", url);
            return url;
        }

        if (!url.startsWith("http")) {
            return url;
        }
        console.log("URLPatch BLOCKED", note, url);
        if (type== "JS") {
            return "./patch/blocked.js";
        }
        if (type== "JSON") {
            return "./patch/blocked.json";
        }
        return "./patch/blocked.html";
    }

    const URLMonitor= function(e) {
        const xhr = e.target;
        // console.warn('URLMonitor', xhr.status, xhr.responseURL);
        if (xhr.status== 404) {
            console.warn('URLMonitor 404', xhr.status, xhr.responseURL);
        }
    }

    // XHR Override
    const origOpen = XMLHttpRequest.prototype.open;
    const origSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.open = function(method, url, async = true, user, pass) {
        return origOpen.call(this, method, URLPatch(url, "XHR"), async, user, pass);
    };

    XMLHttpRequest.prototype.send = function(body) {
        const xhr= this;
        // xhr.addEventListener('error', URLMonitor);
        xhr.addEventListener('load', URLMonitor);
        // xhr.addEventListener('timeout', URLMonitor);
        return origSend.call(this, body);
    };

    // Element
    const originalCreate = document.createElement;
    document.createElement = function(tagName, ...args) {
        const el = originalCreate.call(this, tagName, ...args);
        if (tagName.toLowerCase() === "script") {
            const _setAttribute = el.setAttribute;
            el.setAttribute = function(name, value) {
                if (name === "src") {
                    value = URLPatch(value, "ELA");
                }
                return _setAttribute.call(this, name, value);
            };

            Object.defineProperty(el, "src", {
                configurable: true,
                enumerable: true,
                get() {
                    return this.getAttribute("src");
                },
                set(value) {
                    _setAttribute.call(this, "src", URLPatch(value, "ELS"));
                }
            });
        }
        return el;
    };
})();
