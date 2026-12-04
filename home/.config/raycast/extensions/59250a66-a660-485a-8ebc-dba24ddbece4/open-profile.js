"use strict";var u=Object.defineProperty;var _=Object.getOwnPropertyDescriptor;var U=Object.getOwnPropertyNames;var W=Object.prototype.hasOwnProperty;var E=(e,t)=>{for(var o in t)u(e,o,{get:t[o],enumerable:!0})},G=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of U(t))!W.call(e,n)&&n!==o&&u(e,n,{get:()=>t[n],enumerable:!(r=_(t,n))||r.enumerable});return e};var R=e=>G(u({},"__esModule",{value:!0}),e);var V={};E(V,{default:()=>I});module.exports=R(V);var m=require("@raycast/api");var T=require("child_process"),$=require("util");var h=require("@raycast/api"),y=require("fs/promises"),C=require("os"),P=require("path");function x(e){let t=Object.entries(e).map(([o,r])=>({directory:o,name:r.name,givenName:r.gaia_given_name,activeTime:r.active_time,...r.user_name&&{ga:{name:r.gaia_name||r.gaia_given_name||r.name,email:r.user_name,pictureURL:r.last_downloaded_gaia_picture_url_with_size}}})).sort((o,r)=>o.name.localeCompare(r.name));return(0,h.getPreferenceValues)().sortProfiles==="lastUsed"?M(t):t}function w(e){return[...new Set([...e.givenName?[`${e.givenName} (${e.name})`]:[],e.name])]}var p=async e=>{let t=(0,P.join)((0,C.homedir)(),e.dataPath,"Local State"),o=await(0,y.readFile)(t,"utf8");return{path:t,text:o,state:JSON.parse(o)}};function M(e){return[...e].sort((t,o)=>(o.activeTime??0)-(t.activeTime??0))}var k=require("child_process"),d=require("@raycast/api");function L(e,t){return new Promise((o,r)=>{let n=(0,k.spawn)(e,t,{detached:!0,stdio:["ignore","pipe","pipe"],timeout:15e3}),f="",l="";n.stdout.setEncoding("utf8").on("data",i=>{f+=i}),n.stderr.setEncoding("utf8").on("data",i=>{l+=i}),n.on("error",r),n.on("close",i=>{i===0?o(f.replace(/\r?\n$/,"")):r(new Error(l.trim()||"Chrome action failed or timed out"))}),n.unref()})}function O(e){return L("/usr/bin/osascript",["-e",e])}function a(e){return`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}"`}var A=e=>`{${e.map(a).join(", ")}}`;function D(e){return`
    on findProfileMenu()
      tell application "System Events" to tell process ${a(e.appName)}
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
  `}async function F(e){return x((await p(e)).state.profile.info_cache)}function j(e,t){return w(e).filter(r=>!t.some(n=>n.directory!==e.directory&&w(n).includes(r)))}function H(e,t,o){let r=A(j(e,o));return`${D(t)}
    on selectProfileWindow()
    with timeout of 10 seconds
    if (count ${r}) is 0 then error ${a(`More than one Chrome profile is named "${e.name}". Rename one in Chrome to switch to it.`)}
    set profileMenu to my findProfileMenu()
    -- Switch while Chrome is still in the background: activating first raises the last-used
    -- window, which on another desktop flashes the wrong profile before the switch lands.
    set selectedWindow to my switchProfile(profileMenu, 5)
    if selectedWindow is missing value then
      tell application ${a(t.appName)} to activate
      set selectedWindow to my switchProfile(profileMenu, 30)
    end if
    if selectedWindow is missing value then error "Chrome did not switch to the selected profile"
    tell application ${a(t.appName)} to activate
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
        tell application ${a(t.appName)}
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
  `}function v(e,t,o,r=!1){return["-n","-a",o.appPath,"--args",`--profile-directory=${e.directory}`,...t.action==="newWindow"||r?["--new-window"]:[],...t.action==="openUrl"?[t.url]:t.action==="newTab"?["chrome://newtab/"]:[]]}async function g(e,t,o,r){try{if(t.action==="newWindow")await L("/usr/bin/open",v(e,t,r));else{let n=await F(r).catch(()=>[e]),f=n.find(s=>s.directory===e.directory)??e,l=H(f,r,n),i=s=>["/usr/bin/open",...v(e,t,r,s)].map(b=>`quoted form of ${a(b)}`).join(' & " " & ');await O(`${l}
        with timeout of 10 seconds
          if not (application ${a(r.appName)} is running) then
            do shell script ${i(!0)}
            return
          end if
          try
            set targetWindow to my selectProfileWindow()
          on error errorMessage
            ${t.action==="focus"&&(0,d.getPreferenceValues)().focusWithoutNewWindow?"error errorMessage":`do shell script ${i(!1)}
            return`}
          end try
          tell application ${a(r.appName)}
            tell window id targetWindow
              ${t.action==="openUrl"?J(t.url):t.action==="newTab"?`if URL of active tab is not "chrome://newtab/" then
                make new tab at end of tabs with properties {URL:"chrome://newtab/"}
                set active tab index to count tabs
              end if`:""}
            end tell
          end tell
        end timeout
      `)}return await o(),!0}catch(n){return await(0,d.showToast)(d.Toast.Style.Failure,"Could not open Chrome profile",n instanceof Error?n.message:String(n)),!1}}function J(e){return`set targetURL to ${a(e)}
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
    end if`}var Z=(0,$.promisify)(T.execFile);var c=require("@raycast/api"),S={chrome:{appName:"Google Chrome",dataPath:"Library/Application Support/Google/Chrome",appPath:"/Applications/Google Chrome.app"},"chrome-canary":{appName:"Google Chrome Canary",dataPath:"Library/Application Support/Google/Chrome Canary",appPath:"/Applications/Google Chrome Canary.app"},brave:{appName:"Brave Browser",dataPath:"Library/Application Support/BraveSoftware/Brave-Browser",appPath:"/Applications/Brave Browser.app"},"brave-origin":{appName:"Brave Origin",dataPath:"Library/Application Support/BraveSoftware/Brave-Origin",appPath:"/Applications/Brave Origin.app"}};function B(){let{browser:e}=(0,c.getPreferenceValues)();return S[e]??S.chrome}function N(e){let{popToRootAfterOpen:t}=(0,c.getPreferenceValues)();return(0,c.showHUD)(e,{popToRootType:t?c.PopToRootType.Immediate:c.PopToRootType.Default})}async function I(e){let t=B(),o=e.launchContext?.directory,r=e.launchContext?.name,n=e.launchContext?.givenName,f=e.launchContext?.action??"newTab",l=e.launchContext?.url;if(!o||!r)return await(0,m.showToast)(m.Toast.Style.Failure,"No profile context provided","This command is meant to be launched via a Quicklink. Use 'Switch Profiles' to create one."),null;let i,s;switch(f){case"focus":i={action:"focus"},s=`${r} > Bringing to Front`;break;case"newWindow":i={action:"newWindow"},s=`${r} > Opening New Window`;break;case"openUrl":if(l){i={action:"openUrl",url:l},s=`${r} > Opening ${l}`;break}default:i={action:"newTab"},s=`${r} > Opening New Tab`;break}return await g({directory:o,name:r,givenName:n},i,async()=>{await N(s)},t),null}
