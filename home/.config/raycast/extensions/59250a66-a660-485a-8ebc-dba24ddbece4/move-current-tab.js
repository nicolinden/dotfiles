"use strict";var k=Object.defineProperty;var ee=Object.getOwnPropertyDescriptor;var te=Object.getOwnPropertyNames;var re=Object.prototype.hasOwnProperty;var oe=(e,t)=>{for(var o in t)k(e,o,{get:t[o],enumerable:!0})},ie=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of te(t))!re.call(e,i)&&i!==o&&k(e,i,{get:()=>t[i],enumerable:!(r=ee(t,i))||r.enumerable});return e};var ne=e=>ie(k({},"__esModule",{value:!0}),e);var ue={};oe(ue,{default:()=>K});module.exports=ne(ue);var n=require("@raycast/api"),l=require("react");var G=require("child_process"),B=require("@raycast/api");var y=require("@raycast/api"),E=require("fs/promises"),N=require("os"),U=require("path");function L(e){let t=Object.entries(e).map(([o,r])=>({directory:o,name:r.name,givenName:r.gaia_given_name,activeTime:r.active_time,...r.user_name&&{ga:{name:r.gaia_name||r.gaia_given_name||r.name,email:r.user_name,pictureURL:r.last_downloaded_gaia_picture_url_with_size}}})).sort((o,r)=>o.name.localeCompare(r.name));return(0,y.getPreferenceValues)().sortProfiles==="lastUsed"?ae(t):t}function C(e){return[...new Set([...e.givenName?[`${e.givenName} (${e.name})`]:[],e.name])]}function M(e,t){let o=t.toLocaleLowerCase().trim().split(/\s+/);return e.filter(r=>{let i=[r.name,r.givenName,r.ga?.name,r.ga?.email].join(" ").toLocaleLowerCase();return o.every(c=>i.includes(c))})}function R(e){if(!e)return;let t=e.lastIndexOf("@");if(t<=0||t===e.length-1)return"***@***";let[o,r]=e.slice(0,t);return`${r?o:""}***@${e.slice(t+1)}`}var g=async e=>{let t=(0,U.join)((0,N.homedir)(),e.dataPath,"Local State"),o=await(0,E.readFile)(t,"utf8");return{path:t,text:o,state:JSON.parse(o)}};function ae(e){return[...e].sort((t,o)=>(o.activeTime??0)-(t.activeTime??0))}var se=e=>`hiddenProfiles:${e.dataPath}`;function le(e){try{let t=JSON.parse(e??"[]");return Array.isArray(t)?t.filter(o=>typeof o=="string"):[]}catch{return[]}}async function W(e){return le(await y.LocalStorage.getItem(se(e)))}function T(e,t,o){return e.filter(r=>r.directory!==t&&!o.includes(r.directory))}function ce(e,t){return new Promise((o,r)=>{let i=(0,G.spawn)(e,t,{detached:!0,stdio:["ignore","pipe","pipe"],timeout:15e3}),c="",u="";i.stdout.setEncoding("utf8").on("data",f=>{c+=f}),i.stderr.setEncoding("utf8").on("data",f=>{u+=f}),i.on("error",r),i.on("close",f=>{f===0?o(c.replace(/\r?\n$/,"")):r(new Error(u.trim()||"Chrome action failed or timed out"))}),i.unref()})}function A(e){return ce("/usr/bin/osascript",["-e",e])}function a(e){return`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}"`}var fe=e=>`{${e.map(a).join(", ")}}`;function O(e){return`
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
  `}function de(e,t){return C(e).filter(r=>!t.some(i=>i.directory!==e.directory&&C(i).includes(r)))}function me(e,t,o){let r=fe(de(e,o));return`${O(t)}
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
  `}function pe(e){return`set targetURL to ${a(e)}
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
    end if`}async function D(e,t){let r=(await A(`${O(e)}
    if not (application ${a(e.appName)} is running) then error "Open a Chrome tab first"
    set profileLabel to my checkedProfileLabel(my findProfileMenu())
    tell application ${a(e.appName)}
      if (count windows) is 0 then error "Open a Chrome tab first"
      if mode of front window is "incognito" then error "Moving incognito tabs is not supported"
      set sourceWindow to id of front window
      set sourceTab to id of active tab of front window
      set sourceURL to URL of active tab of front window
    end tell
    set separator to ASCII character 31
    if sourceURL contains separator or profileLabel contains separator then error "Unsupported tab URL or profile name"
    return (sourceWindow as text) & separator & (sourceTab as text) & separator & sourceURL & separator & profileLabel`)).split(""),[i,c,u,f]=r,b=t.filter(P=>C(P).includes(f));if(r.length!==4||b.length!==1||!u||!Number.isSafeInteger(Number(i))||!Number.isSafeInteger(Number(c))||Number(i)<=0||Number(c)<=0)throw new Error("Could not identify the current tab and its profile");return{windowId:Number(i),tabId:Number(c),url:u,profile:b[0]}}async function F(e,t,o,r){if(e.profile.directory===t.directory)throw new Error("Choose another profile");await A(`${me(t,o,r)}
    set targetWindow to my selectProfileWindow()
    if targetWindow is ${e.windowId} then error "Chrome did not open the destination profile. The original tab was kept."
    with timeout of 10 seconds
    tell application ${a(o.appName)}
      set sourceWindow to window id ${e.windowId}
      set sourceTab to tab id ${e.tabId} of sourceWindow
      if URL of sourceTab is not ${a(e.url)} then error "The source tab changed. Run the command again."
      tell window id targetWindow
        ${pe(e.url)}
        set destinationTab to active tab
        if URL of destinationTab is not ${a(e.url)} then error "Could not confirm the destination tab. The original tab was kept."
      end tell
      if URL of sourceTab is not ${a(e.url)} then error "The source tab changed. The original tab was kept."
      close sourceTab
      activate
    end tell
    end timeout`)}var p=require("@raycast/api"),H={chrome:{appName:"Google Chrome",dataPath:"Library/Application Support/Google/Chrome",appPath:"/Applications/Google Chrome.app"},"chrome-canary":{appName:"Google Chrome Canary",dataPath:"Library/Application Support/Google/Chrome Canary",appPath:"/Applications/Google Chrome Canary.app"},brave:{appName:"Brave Browser",dataPath:"Library/Application Support/BraveSoftware/Brave-Browser",appPath:"/Applications/Brave Browser.app"},"brave-origin":{appName:"Brave Origin",dataPath:"Library/Application Support/BraveSoftware/Brave-Origin",appPath:"/Applications/Brave Origin.app"}};function j(){let{browser:e}=(0,p.getPreferenceValues)();return H[e]??H.chrome}function V(e){let{popToRootAfterOpen:t}=(0,p.getPreferenceValues)();return(0,p.showHUD)(e,{popToRootType:t?p.PopToRootType.Immediate:p.PopToRootType.Default})}var J=require("url");var X=require("child_process"),z=require("util");var ve=(0,z.promisify)(X.execFile);function q(e){if(typeof e!="string")return!1;let t=e.trim();if(/^(javascript|data|vbscript):/i.test(t))return!1;try{switch(new J.URL(t).protocol){case"http:":case"https:":case"chrome:":case"chrome-extension:":case"about:":return!0;case"view-source:":return t.length>12;default:return!1}}catch{return!1}}var w=require("react/jsx-runtime");function K(){let e=j(),{maskProfileEmails:t}=(0,n.getPreferenceValues)(),[o,r]=(0,l.useState)(),[i,c]=(0,l.useState)([]),[u,f]=(0,l.useState)([]),[b,P]=(0,l.useState)(""),[Q,x]=(0,l.useState)(!0),[$,Y]=(0,l.useState)(),v=(0,l.useRef)(!1),I=(0,l.useRef)(!1);async function _(d,s,m){if(!v.current){v.current=!0,x(!0);try{await F(d,s,e,m),await V(`Moved tab to ${s.name}`)}catch(h){await(0,n.showToast)(n.Toast.Style.Failure,"Could not move tab",h instanceof Error?h.message:String(h))}finally{v.current=!1,x(!1)}}}(0,l.useEffect)(()=>{if(I.current)return;I.current=!0;async function d(){try{let s=L((await g(e)).state.profile.info_cache);if(s.length<2)throw new Error("Create another Chrome profile first");let m=await D(e,s);if(!q(m.url))throw new Error("This tab's URL cannot be moved to another profile");let h=await W(e),S=T(s,m.profile.directory,h);if(S.length===0)throw new Error("All other profiles are hidden. Unhide one in Switch Profiles.");c(s),f(h),r(m),S.length===1&&await _(m,S[0],s)}catch(s){let m=s instanceof Error?s.message:String(s);Y(m),await(0,n.showToast)(n.Toast.Style.Failure,"Could not read current tab",m)}finally{x(!1)}}d()},[]);let Z=T(i,o?.profile.directory,u);return(0,w.jsx)(n.List,{isLoading:Q,filtering:!1,onSearchTextChange:P,searchBarPlaceholder:"Move Tab to Profile",children:$?(0,w.jsx)(n.List.EmptyView,{title:"Cannot Move Current Tab",description:$,icon:n.Icon.ExclamationMark}):o&&M(Z,b).map(d=>(0,w.jsx)(n.List.Item,{title:d.name,subtitle:t?R(d.ga?.email):d.ga?.email,icon:n.Icon.Person,actions:(0,w.jsx)(n.ActionPanel,{children:(0,w.jsx)(n.Action,{title:"Move Tab Here",icon:n.Icon.ArrowRight,onAction:()=>_(o,d,i)})})},d.directory))})}
