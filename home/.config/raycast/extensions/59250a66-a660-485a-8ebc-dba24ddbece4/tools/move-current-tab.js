"use strict";var u=Object.defineProperty;var R=Object.getOwnPropertyDescriptor;var W=Object.getOwnPropertyNames;var G=Object.prototype.hasOwnProperty;var M=(e,t)=>{for(var o in t)u(e,o,{get:t[o],enumerable:!0})},O=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of W(t))!G.call(e,i)&&i!==o&&u(e,i,{get:()=>t[i],enumerable:!(r=R(t,i))||r.enumerable});return e};var A=e=>O(u({},"__esModule",{value:!0}),e);var z={};M(z,{default:()=>U});module.exports=A(z);var v=require("child_process"),w=require("@raycast/api");var d=require("@raycast/api"),b=require("fs/promises"),y=require("os"),C=require("path");function h(e){let t=Object.entries(e).map(([o,r])=>({directory:o,name:r.name,givenName:r.gaia_given_name,activeTime:r.active_time,...r.user_name&&{ga:{name:r.gaia_name||r.gaia_given_name||r.name,email:r.user_name,pictureURL:r.last_downloaded_gaia_picture_url_with_size}}})).sort((o,r)=>o.name.localeCompare(r.name));return(0,d.getPreferenceValues)().sortProfiles==="lastUsed"?D(t):t}function p(e){return[...new Set([...e.givenName?[`${e.givenName} (${e.name})`]:[],e.name])]}var c=async e=>{let t=(0,C.join)((0,y.homedir)(),e.dataPath,"Local State"),o=await(0,b.readFile)(t,"utf8");return{path:t,text:o,state:JSON.parse(o)}};function D(e){return[...e].sort((t,o)=>(o.activeTime??0)-(t.activeTime??0))}var F=e=>`hiddenProfiles:${e.dataPath}`;function j(e){try{let t=JSON.parse(e??"[]");return Array.isArray(t)?t.filter(o=>typeof o=="string"):[]}catch{return[]}}async function P(e){return j(await d.LocalStorage.getItem(F(e)))}function x(e,t,o){return e.filter(r=>r.directory!==t&&!o.includes(r.directory))}function H(e,t){return new Promise((o,r)=>{let i=(0,v.spawn)(e,t,{detached:!0,stdio:["ignore","pipe","pipe"],timeout:15e3}),a="",l="";i.stdout.setEncoding("utf8").on("data",s=>{a+=s}),i.stderr.setEncoding("utf8").on("data",s=>{l+=s}),i.on("error",r),i.on("close",s=>{s===0?o(a.replace(/\r?\n$/,"")):r(new Error(l.trim()||"Chrome action failed or timed out"))}),i.unref()})}function L(e){return H("/usr/bin/osascript",["-e",e])}function n(e){return`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}"`}var V=e=>`{${e.map(n).join(", ")}}`;function k(e){return`
    on findProfileMenu()
      tell application "System Events" to tell process ${n(e.appName)}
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
  `}function J(e,t){return p(e).filter(r=>!t.some(i=>i.directory!==e.directory&&p(i).includes(r)))}function X(e,t,o){let r=V(J(e,o));return`${k(t)}
    on selectProfileWindow()
    with timeout of 10 seconds
    if (count ${r}) is 0 then error ${n(`More than one Chrome profile is named "${e.name}". Rename one in Chrome to switch to it.`)}
    set profileMenu to my findProfileMenu()
    -- Switch while Chrome is still in the background: activating first raises the last-used
    -- window, which on another desktop flashes the wrong profile before the switch lands.
    set selectedWindow to my switchProfile(profileMenu, 5)
    if selectedWindow is missing value then
      tell application ${n(t.appName)} to activate
      set selectedWindow to my switchProfile(profileMenu, 30)
    end if
    if selectedWindow is missing value then error "Chrome did not switch to the selected profile"
    tell application ${n(t.appName)} to activate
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
        tell application ${n(t.appName)}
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
  `}function q(e){return`set targetURL to ${n(e)}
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
    end if`}async function S(e,t){let r=(await L(`${k(e)}
    if not (application ${n(e.appName)} is running) then error "Open a Chrome tab first"
    set profileLabel to my checkedProfileLabel(my findProfileMenu())
    tell application ${n(e.appName)}
      if (count windows) is 0 then error "Open a Chrome tab first"
      if mode of front window is "incognito" then error "Moving incognito tabs is not supported"
      set sourceWindow to id of front window
      set sourceTab to id of active tab of front window
      set sourceURL to URL of active tab of front window
    end tell
    set separator to ASCII character 31
    if sourceURL contains separator or profileLabel contains separator then error "Unsupported tab URL or profile name"
    return (sourceWindow as text) & separator & (sourceTab as text) & separator & sourceURL & separator & profileLabel`)).split(""),[i,a,l,s]=r,f=t.filter(E=>p(E).includes(s));if(r.length!==4||f.length!==1||!l||!Number.isSafeInteger(Number(i))||!Number.isSafeInteger(Number(a))||Number(i)<=0||Number(a)<=0)throw new Error("Could not identify the current tab and its profile");return{windowId:Number(i),tabId:Number(a),url:l,profile:f[0]}}async function B(e,t,o,r){if(e.profile.directory===t.directory)throw new Error("Choose another profile");await L(`${X(t,o,r)}
    set targetWindow to my selectProfileWindow()
    if targetWindow is ${e.windowId} then error "Chrome did not open the destination profile. The original tab was kept."
    with timeout of 10 seconds
    tell application ${n(o.appName)}
      set sourceWindow to window id ${e.windowId}
      set sourceTab to tab id ${e.tabId} of sourceWindow
      if URL of sourceTab is not ${n(e.url)} then error "The source tab changed. Run the command again."
      tell window id targetWindow
        ${q(e.url)}
        set destinationTab to active tab
        if URL of destinationTab is not ${n(e.url)} then error "Could not confirm the destination tab. The original tab was kept."
      end tell
      if URL of sourceTab is not ${n(e.url)} then error "The source tab changed. The original tab was kept."
      close sourceTab
      activate
    end tell
    end timeout`)}var m=require("@raycast/api"),T={chrome:{appName:"Google Chrome",dataPath:"Library/Application Support/Google/Chrome",appPath:"/Applications/Google Chrome.app"},"chrome-canary":{appName:"Google Chrome Canary",dataPath:"Library/Application Support/Google/Chrome Canary",appPath:"/Applications/Google Chrome Canary.app"},brave:{appName:"Brave Browser",dataPath:"Library/Application Support/BraveSoftware/Brave-Browser",appPath:"/Applications/Brave Browser.app"},"brave-origin":{appName:"Brave Origin",dataPath:"Library/Application Support/BraveSoftware/Brave-Origin",appPath:"/Applications/Brave Origin.app"}};function $(){let{browser:e}=(0,m.getPreferenceValues)();return T[e]??T.chrome}var I=require("url");var _=require("child_process"),N=require("util");var ie=(0,N.promisify)(_.execFile);function g(e){if(typeof e!="string")return!1;let t=e.trim();if(/^(javascript|data|vbscript):/i.test(t))return!1;try{switch(new I.URL(t).protocol){case"http:":case"https:":case"chrome:":case"chrome-extension:":case"about:":return!0;case"view-source:":return t.length>12;default:return!1}}catch{return!1}}async function U({directory:e,expectedUrl:t}){let o=$(),{state:r}=await c(o),i=h(r.profile.info_cache),a=await S(o,i);if(!g(a.url))throw new Error("This tab's URL cannot be moved to another profile");if(t!==void 0&&(!g(t)||new URL(t).href!==new URL(a.url).href))throw new Error("Select the tab with the requested URL first");let l=await P(o),s=x(i,a.profile.directory,l).find(f=>f.directory===e);if(!s)throw new Error("Choose a visible destination profile different from the current profile");return await B(a,s,o,i),{fromProfile:a.profile.name,toProfile:s.name}}
