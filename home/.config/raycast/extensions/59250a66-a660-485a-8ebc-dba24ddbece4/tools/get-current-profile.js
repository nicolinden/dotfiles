"use strict";var l=Object.defineProperty;var k=Object.getOwnPropertyDescriptor;var B=Object.getOwnPropertyNames;var L=Object.prototype.hasOwnProperty;var I=(e,t)=>{for(var r in t)l(e,r,{get:t[r],enumerable:!0})},T=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of B(t))!L.call(e,n)&&n!==r&&l(e,n,{get:()=>t[n],enumerable:!(o=k(t,n))||o.enumerable});return e};var $=e=>T(l({},"__esModule",{value:!0}),e);var R={};I(R,{default:()=>v});module.exports=$(R);var b=require("child_process"),f=require("@raycast/api");var c=require("@raycast/api"),m=require("fs/promises"),p=require("os"),u=require("path");function h(e){let t=Object.entries(e).map(([r,o])=>({directory:r,name:o.name,givenName:o.gaia_given_name,activeTime:o.active_time,...o.user_name&&{ga:{name:o.gaia_name||o.gaia_given_name||o.name,email:o.user_name,pictureURL:o.last_downloaded_gaia_picture_url_with_size}}})).sort((r,o)=>r.name.localeCompare(o.name));return(0,c.getPreferenceValues)().sortProfiles==="lastUsed"?S(t):t}function g(e){return[...new Set([...e.givenName?[`${e.givenName} (${e.name})`]:[],e.name])]}var w=async e=>{let t=(0,u.join)((0,p.homedir)(),e.dataPath,"Local State"),r=await(0,m.readFile)(t,"utf8");return{path:t,text:r,state:JSON.parse(r)}};function S(e){return[...e].sort((t,r)=>(r.activeTime??0)-(t.activeTime??0))}function N(e,t){return new Promise((r,o)=>{let n=(0,b.spawn)(e,t,{detached:!0,stdio:["ignore","pipe","pipe"],timeout:15e3}),a="",d="";n.stdout.setEncoding("utf8").on("data",i=>{a+=i}),n.stderr.setEncoding("utf8").on("data",i=>{d+=i}),n.on("error",o),n.on("close",i=>{i===0?r(a.replace(/\r?\n$/,"")):o(new Error(d.trim()||"Chrome action failed or timed out"))}),n.unref()})}function _(e){return N("/usr/bin/osascript",["-e",e])}function C(e){return`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}"`}function U(e){return`
    on findProfileMenu()
      tell application "System Events" to tell process ${C(e.appName)}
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
  `}async function G(e){return h((await w(e)).state.profile.info_cache)}async function P(e){let t=C(e.appName),r=await _(`
    ${U(e)}
    if not (application ${t} is running) then error "Open a regular browser window first"
    tell application ${t}
      if (count windows) is 0 then error "Open a regular browser window first"
      if mode of front window is not "normal" then error "Select a regular browser window first"
    end tell
    return my checkedProfileLabel(my findProfileMenu())`),n=(await G(e)).filter(a=>g(a).includes(r));if(n.length!==1)throw new Error("Could not identify the active browser profile");return n[0]}var s=require("@raycast/api"),y={chrome:{appName:"Google Chrome",dataPath:"Library/Application Support/Google/Chrome",appPath:"/Applications/Google Chrome.app"},"chrome-canary":{appName:"Google Chrome Canary",dataPath:"Library/Application Support/Google/Chrome Canary",appPath:"/Applications/Google Chrome Canary.app"},brave:{appName:"Brave Browser",dataPath:"Library/Application Support/BraveSoftware/Brave-Browser",appPath:"/Applications/Brave Browser.app"},"brave-origin":{appName:"Brave Origin",dataPath:"Library/Application Support/BraveSoftware/Brave-Origin",appPath:"/Applications/Brave Origin.app"}};function x(){let{browser:e}=(0,s.getPreferenceValues)();return y[e]??y.chrome}async function v(){let{name:e}=await P(x());return{profile:e}}
