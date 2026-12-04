"use strict";var h=Object.defineProperty;var E=Object.getOwnPropertyDescriptor;var W=Object.getOwnPropertyNames;var R=Object.prototype.hasOwnProperty;var G=(e,t)=>{for(var o in t)h(e,o,{get:t[o],enumerable:!0})},M=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of W(t))!R.call(e,i)&&i!==o&&h(e,i,{get:()=>t[i],enumerable:!(r=E(t,i))||r.enumerable});return e};var O=e=>M(h({},"__esModule",{value:!0}),e);var Q={};G(Q,{default:()=>N});module.exports=O(Q);var k=require("child_process"),c=require("@raycast/api");var d=require("@raycast/api"),y=require("fs/promises"),C=require("os"),P=require("path");function w(e){let t=Object.entries(e).map(([o,r])=>({directory:o,name:r.name,givenName:r.gaia_given_name,activeTime:r.active_time,...r.user_name&&{ga:{name:r.gaia_name||r.gaia_given_name||r.name,email:r.user_name,pictureURL:r.last_downloaded_gaia_picture_url_with_size}}})).sort((o,r)=>o.name.localeCompare(r.name));return(0,d.getPreferenceValues)().sortProfiles==="lastUsed"?A(t):t}function g(e){return[...new Set([...e.givenName?[`${e.givenName} (${e.name})`]:[],e.name])]}var f=async e=>{let t=(0,P.join)((0,C.homedir)(),e.dataPath,"Local State"),o=await(0,y.readFile)(t,"utf8");return{path:t,text:o,state:JSON.parse(o)}};function A(e){return[...e].sort((t,o)=>(o.activeTime??0)-(t.activeTime??0))}var D=e=>`hiddenProfiles:${e.dataPath}`;function F(e){try{let t=JSON.parse(e??"[]");return Array.isArray(t)?t.filter(o=>typeof o=="string"):[]}catch{return[]}}async function j(e){return F(await d.LocalStorage.getItem(D(e)))}async function x(e){let{state:t}=await f(e),o=await j(e);return w(t.profile.info_cache).filter(r=>!o.includes(r.directory))}function L(e,t){return new Promise((o,r)=>{let i=(0,k.spawn)(e,t,{detached:!0,stdio:["ignore","pipe","pipe"],timeout:15e3}),n="",l="";i.stdout.setEncoding("utf8").on("data",a=>{n+=a}),i.stderr.setEncoding("utf8").on("data",a=>{l+=a}),i.on("error",r),i.on("close",a=>{a===0?o(n.replace(/\r?\n$/,"")):r(new Error(l.trim()||"Chrome action failed or timed out"))}),i.unref()})}function H(e){return L("/usr/bin/osascript",["-e",e])}var p={Focus:{action:"focus"},NewTab:{action:"newTab"},NewWindow:{action:"newWindow"},openUrl:e=>({action:"openUrl",url:e})};function s(e){return`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}"`}var V=e=>`{${e.map(s).join(", ")}}`;function J(e){return`
    on findProfileMenu()
      tell application "System Events" to tell process ${s(e.appName)}
        -- Chrome's usual Profiles slot first: the full scan walks every tab listed in the Tab menu.
        set barCount to count menu bar items of menu bar 1
        set menuOrder to {}
        if barCount > 7 then set end of menuOrder to 8
        repeat with menuIndex from barCount to 1 by -1
          if menuIndex is not 8 then set end of menuOrder to menuIndex
        end repeat
        repeat with menuIndex in menuOrder
          set barItem to menu bar item (contents of menuIndex) of menu bar 1
          if exists menu 1 of barItem then
            repeat with profileItem in menu items of menu 1 of barItem
              if exists attribute "AXIdentifier" of profileItem then
                if value of attribute "AXIdentifier" of profileItem is "switchToProfileFromMenu:" then return menu 1 of barItem
              end if
            end repeat
          end if
        end repeat
      end tell
      error "Could not identify Chrome's Profiles menu. Check Raycast's Accessibility permission."
    end findProfileMenu

    on checkedProfileLabel(profileMenu)
      tell application "System Events"
        repeat with profileItem in menu items of profileMenu
          if exists attribute "AXMenuItemMarkChar" of profileItem then
            set mark to value of attribute "AXMenuItemMarkChar" of profileItem
            if mark is not missing value and mark is not "" then return name of profileItem
          end if
        end repeat
      end tell
      error "Could not identify the active Chrome profile"
    end checkedProfileLabel
  `}async function X(e){return w((await f(e)).state.profile.info_cache)}function q(e,t){return g(e).filter(r=>!t.some(i=>i.directory!==e.directory&&g(i).includes(r)))}function z(e,t,o){let r=V(q(e,o));return`${J(t)}
    on selectProfileWindow()
    with timeout of 10 seconds
    if (count ${r}) is 0 then error ${s(`More than one Chrome profile is named "${e.name}". Rename one in Chrome to switch to it.`)}
    set profileMenu to my findProfileMenu()
    -- Switch while Chrome is still in the background: activating first raises the last-used
    -- window, which on another desktop flashes the wrong profile before the switch lands.
    set selectedWindow to my switchProfile(profileMenu, 5)
    if selectedWindow is missing value then
      tell application ${s(t.appName)} to activate
      set selectedWindow to my switchProfile(profileMenu, 30)
    end if
    if selectedWindow is missing value then error "Chrome did not switch to the selected profile"
    tell application ${s(t.appName)} to activate
    return selectedWindow
    end timeout
    end selectProfileWindow

    on switchProfile(profileMenu, attempts)
    tell application "System Events"
      repeat with candidateName in ${r}
        if exists menu item (contents of candidateName) of profileMenu then
          click menu item (contents of candidateName) of profileMenu
          exit repeat
        end if
      end repeat
    end tell
    delay 0.3
    repeat attempts times
      if (my checkedProfileLabel(profileMenu)) is in ${r} then
        tell application ${s(t.appName)}
          if (count windows) > 0 then
            set selectedWindow to id of front window
            if mode of front window is "normal" then return selectedWindow
          end if
        end tell
      end if
      delay 0.1
    end repeat
    return missing value
    end switchProfile
  `}function v(e,t,o,r=!1){return["-n","-a",o.appPath,"--args",`--profile-directory=${e.directory}`,...t.action==="newWindow"||r?["--new-window"]:[],...t.action==="openUrl"?[t.url]:t.action==="newTab"?["chrome://newtab/"]:[]]}async function b(e,t,o,r){try{if(t.action==="newWindow")await L("/usr/bin/open",v(e,t,r));else{let i=await X(r).catch(()=>[e]),n=i.find(u=>u.directory===e.directory)??e,l=z(n,r,i),a=u=>["/usr/bin/open",...v(e,t,r,u)].map(U=>`quoted form of ${s(U)}`).join(' & " " & ');await H(`${l}
        with timeout of 10 seconds
          if not (application ${s(r.appName)} is running) then
            do shell script ${a(!0)}
            return
          end if
          try
            set targetWindow to my selectProfileWindow()
          on error errorMessage
            ${t.action==="focus"&&(0,c.getPreferenceValues)().focusWithoutNewWindow?"error errorMessage":`do shell script ${a(!1)}
            return`}
          end try
          tell application ${s(r.appName)}
            tell window id targetWindow
              ${t.action==="openUrl"?K(t.url):t.action==="newTab"?`if URL of active tab is not "chrome://newtab/" then
                make new tab at end of tabs with properties {URL:"chrome://newtab/"}
                set active tab index to count tabs
              end if`:""}
            end tell
          end tell
        end timeout
      `)}return await o(),!0}catch(i){return await(0,c.showToast)(c.Toast.Style.Failure,"Could not open Chrome profile",i instanceof Error?i.message:String(i)),!1}}function K(e){return`set targetURL to ${s(e)}
    set foundTab to false
    repeat with t from 1 to count tabs
      if URL of tab t is targetURL then
        set active tab index to t
        set foundTab to true
        exit repeat
      end if
    end repeat
    if not foundTab then
      make new tab at end of tabs with properties {URL:targetURL}
      set active tab index to count tabs
    end if`}var m=require("@raycast/api"),S={chrome:{appName:"Google Chrome",dataPath:"Library/Application Support/Google/Chrome",appPath:"/Applications/Google Chrome.app"},"chrome-canary":{appName:"Google Chrome Canary",dataPath:"Library/Application Support/Google/Chrome Canary",appPath:"/Applications/Google Chrome Canary.app"},brave:{appName:"Brave Browser",dataPath:"Library/Application Support/BraveSoftware/Brave-Browser",appPath:"/Applications/Brave Browser.app"},"brave-origin":{appName:"Brave Origin",dataPath:"Library/Application Support/BraveSoftware/Brave-Origin",appPath:"/Applications/Brave Origin.app"}};function B(){let{browser:e}=(0,m.getPreferenceValues)();return S[e]??S.chrome}var T=require("url");var $=require("child_process"),I=require("util");var ie=(0,I.promisify)($.execFile);function _(e){if(typeof e!="string")return!1;let t=e.trim();if(/^(javascript|data|vbscript):/i.test(t))return!1;try{switch(new T.URL(t).protocol){case"http:":case"https:":case"chrome:":case"chrome-extension:":case"about:":return!0;case"view-source:":return t.length>12;default:return!1}}catch{return!1}}async function N({directory:e,url:t}){let o=t?.trim();if(t!==void 0&&(!o||!/^https?:\/\//i.test(o)||!_(o)))throw new Error("Provide an absolute HTTP or HTTPS URL.");let r=B(),n=(await x(r)).find(a=>a.directory===e);if(!n)throw new Error("Profile unavailable. Run List Profiles to get a visible profile's directory ID.");let l=o?p.openUrl(o):p.Focus;if(!await b(n,l,async()=>{},r))throw new Error(`Could not open the "${n.name}" profile in ${r.appName}.`);return o?{profile:n.name,url:o}:{profile:n.name}}
