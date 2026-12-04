"use strict";var X=Object.create;var b=Object.defineProperty;var Y=Object.getOwnPropertyDescriptor;var ee=Object.getOwnPropertyNames;var te=Object.getPrototypeOf,re=Object.prototype.hasOwnProperty;var ie=(e,t)=>{for(var n in t)b(e,n,{get:t[n],enumerable:!0})},U=(e,t,n,u)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of ee(t))!re.call(e,l)&&l!==n&&b(e,l,{get:()=>t[l],enumerable:!(u=Y(t,l))||u.enumerable});return e};var N=(e,t,n)=>(n=e!=null?X(te(e)):{},U(t||!e||!e.__esModule?b(n,"default",{value:e,enumerable:!0}):n,e)),ne=e=>U(b({},"__esModule",{value:!0}),e);var me={};ie(me,{default:()=>J});module.exports=ne(me);var r=require("@raycast/api"),Z=N(require("react"));var v=require("@linear/sdk"),E=require("@raycast/api"),q=require("@raycast/utils"),y=null;async function se(e,t,n,u,l){let d=JSON.stringify({query:n,variables:u}),g=new Headers(t.headers);new Headers(l).forEach((f,i)=>g.set(i,f)),g.set("Content-Type","application/json");let c=await fetch(e,{...t,method:"POST",headers:Object.fromEntries(g.entries()),body:d}),p=c.headers.get("Content-Type")?.startsWith("application/json")?await c.json():await c.text();if(typeof p!="string"&&c.ok&&!p.errors&&p.data)return{...p,headers:c.headers,status:c.status};throw new Error(typeof p=="string"?p:p.errors?.[0]?.message??`GraphQL Error (${c.status})`)}var P=q.OAuthService.linear({scope:"read write",onAuthorize({token:e}){y=new v.LinearClient({accessToken:e,headers:{"public-file-urls-expire-in":"60","linear-raycast-extension-name":E.environment.extensionName}});let t=y.client;t.rawRequest=((n,u,l)=>se(t.url,t.options,n,u,l))}});function m(){if(!y)throw new Error("No linear client initialized");return{linearClient:y,graphQLClient:y.client}}async function j(){let{graphQLClient:e}=m(),t=[],n,u=null;do{let d=(await e.rawRequest(`query UnreadInbox($after: String) {
        inboxNotifications(unreadOnly: true, first: 50, after: $after) {
          nodes {
            id
            type
            createdAt
            readAt
            snoozedUntilAt
            title
            subtitle
            url
            actor { displayName avatarUrl }
            botActor { name }
          }
          pageInfo { hasNextPage endCursor }
        }
        organization { urlKey }
      }`,{after:u})).data;if(!d)throw new Error("Failed to load inbox notifications.");t.push(...d.inboxNotifications.nodes),n=d.organization.urlKey;let{hasNextPage:g,endCursor:c}=d.inboxNotifications.pageInfo;if(g&&(!c||c===u))throw new Error("Failed to load the next page of inbox notifications.");u=g?c:null}while(u);return{notifications:t,urlKey:n}}async function T(e){let{graphQLClient:t}=m(),{data:n}=await t.rawRequest(`mutation ReadInboxGroup($id: String!) {
      inboxNotificationUpdate(id: $id, input: { read: true }) {
        success
      }
    }`,{id:e});if(!n?.inboxNotificationUpdate.success)throw new Error("Failed to mark the notification group as read.")}async function B(e){let{graphQLClient:t}=m(),{data:n}=await t.rawRequest(`
      mutation {
        notificationUpdate(id: "${e.id}", input: {readAt: ${e.readAt?`"${e.readAt.toISOString()}"`:null}}) {
          success
        }
      }
    `);return{success:n?.notificationUpdate.success}}var I=require("@raycast/api"),D=require("@raycast/utils"),A=N(require("react"));var M=require("@raycast/api"),oe=!1;async function Q(){oe=!!(await(0,M.getApplications)()).find(n=>n.bundleId==="com.linear")}var h=require("react/jsx-runtime");function ae({children:e}){return(0,A.useEffect)(()=>{Q()},[]),e}var x=class extends A.default.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}render(){let{error:t}=this.state;if(!t)return this.props.children;if(!(t.message.includes("invalid_grant")||t.message.includes("Error while fetching tokens")||t.message.includes("Could not initialize OAuth")))throw t;return(0,h.jsx)(I.Detail,{markdown:`# Sign In Failed

Failed to authenticate with Linear:
\`\`\`
${t.message}
\`\`\`

This can happen when the network is unreliable or the authorization code has expired. Please try signing in again.`,actions:(0,h.jsx)(I.ActionPanel,{children:(0,h.jsx)(I.Action,{title:"Sign in Again",onAction:async()=>{await P.client.removeTokens(),this.setState({error:null})}})})})}},ue=(0,D.withAccessToken)(P)(ae);function L({children:e}){return(0,h.jsx)(x,{children:(0,h.jsx)(ue,{children:e})})}var le=require("@raycast/api"),de=N(require("node-emoji"));var ce=require("lodash");function z(e){return e.length!==0?String(e.length):void 0}function O(e){if(e.url)return e.url;if(e.comment?.url)return e.comment.url;if(e.projectUpdate?.url)return e.projectUpdate.url;if(e.project?.url)return e.project.url;if(e.issue?.url)return e.issue.url}var C=require("@raycast/api"),F=require("@raycast/utils");function V(e){return e?{source:e.avatarUrl?encodeURI(e.avatarUrl):(0,F.getAvatarIcon)(e.displayName.toUpperCase()),mask:C.Image.Mask.Circle}:C.Icon.Person}var H=require("@raycast/utils"),_=require("lodash");var G=require("@raycast/api");var Be=(0,G.getPreferenceValues)();var W=`
  id
  identifier
  title
  branchName
  priority
  priorityLabel
  estimate
  dueDate
  updatedAt
  url
  number
  labels {
    nodes {
      id
      name
      color
    }
  }
  state {
    id
    type
    name
    color
  }
  assignee {
    id
    displayName
    email
    avatarUrl
  }
  team {
    id
    issueEstimationType
    issueEstimationAllowZero
    issueEstimationExtended
    activeCycle {
      id
    }
  }
  cycle {
    id
    number
    startsAt
    endsAt
    completedAt
  }
  parent {
    id
    title
    number
    state {
      type
      color
    }
  }
  project {
    id
    name
    icon
    color
  }
  projectMilestone {
    id
    name
  }
`;async function K(){let{graphQLClient:e}=m(),{data:t}=await e.rawRequest(`
      query {
        notifications {
          nodes {
            id
            type
            createdAt
            readAt
            snoozedUntilAt
            title
            subtitle
            url
            actor {
              displayName
              avatarUrl
            }
            botActor {
              name
            }
            ... on IssueNotification {
              reactionEmoji
              comment {
                body
                url
              }
              issue {
                ${W}
              }
            }
            ... on ProjectNotification {
              project {
                url
                name
              }
              projectUpdate {
                url
              }
            }
          }
        }
        organization {
          urlKey
        }
      }
    `);return{notifications:t?.notifications.nodes,urlKey:t?.organization.urlKey}}function pe(e){return e?j():K()}function S(e=!1){let{data:t,error:n,isLoading:u,mutate:l}=(0,H.useCachedPromise)(pe,[e]),{notifications:d,urlKey:g}=t||{},c=new Date,[p,f]=e?[[],d??[]]:(0,_.chain)(d).filter(i=>!i.snoozedUntilAt||i.snoozedUntilAt<c).partition(i=>!!i.readAt).value();return{urlKey:g,readNotifications:p,unreadNotifications:f,notificationsError:n,isLoadingNotifications:!t&&!n||u,mutateNotifications:l}}var a=require("react/jsx-runtime"),w=(0,r.getPreferenceValues)();function ge(){let{isLoadingNotifications:e,unreadNotifications:t,urlKey:n,mutateNotifications:u}=S(w.groupNotifications);function l(i,s){return w.groupNotifications?T(i):B({id:i,readAt:s})}async function d(i){await u(l(i.id,new Date),{optimisticUpdate(s){return s&&{...s,notifications:w.groupNotifications?s.notifications?.filter(o=>o.id!==i.id):s.notifications?.map(o=>o.id===i.id?{...o,readAt:new Date}:o)}},shouldRevalidateAfter:!0})}async function g(i){let o=(await(0,r.getApplications)()).find(k=>k.bundleId==="com.linear"),R=O(i);R?await(0,r.open)(R,o):await c(),await d(i)}async function c(){let s=(await(0,r.getApplications)()).find(o=>o.bundleId==="com.linear");await(0,r.open)(`https://linear.app/${n}/inbox`,s)}async function p(){if(t.length===0)return;let i=new Date;await u(Promise.all(t.map(s=>l(s.id,i))),{optimisticUpdate(s){return s&&{...s,notifications:w.groupNotifications?[]:s.notifications?.map(o=>o.readAt?o:{...o,readAt:i})}},shouldRevalidateAfter:!0})}let f=(i,s)=>{let o=i.length>s?"\u2026":"";return i.substring(0,s).trim()+o};return!w.alwaysShow&&!e&&t&&t.length===0?null:(0,a.jsxs)(r.MenuBarExtra,{title:z(t),icon:{source:{dark:"dark/linear.svg",light:"light/linear.svg"}},isLoading:e,children:[(0,a.jsxs)(r.MenuBarExtra.Section,{children:[(0,a.jsx)(r.MenuBarExtra.Item,{title:"Open Inbox",icon:"linear-app-icon.png",shortcut:r.Keyboard.Shortcut.Common.Open,onAction:c}),t.length>0?(0,a.jsx)(r.MenuBarExtra.Item,{title:"Mark All as Read",icon:r.Icon.CheckCircle,shortcut:{macOS:{modifiers:["cmd","shift"],key:"u"},Windows:{modifiers:["ctrl","shift"],key:"u"}},onAction:p}):null]}),(0,a.jsxs)(r.MenuBarExtra.Section,{children:[(0,a.jsx)(r.MenuBarExtra.Item,{title:t.length!==0?"Unread Notifications":"No Unread Notifications"}),t.map(i=>{let s=f(i.subtitle,30),o=i.actor?V(i.actor):"linear-app-icon.png",R=f(i.title,20),k=`${i.subtitle}: ${i.title}`;return(0,a.jsx)(r.MenuBarExtra.Item,{icon:o,title:s,subtitle:R,tooltip:k,onAction:()=>g(i),alternate:(0,a.jsx)(r.MenuBarExtra.Item,{icon:o,title:s,subtitle:"Mark as Read",tooltip:k,onAction:()=>d(i)})},i.id)})]}),(0,a.jsxs)(r.MenuBarExtra.Section,{children:[(0,a.jsx)(r.MenuBarExtra.Item,{icon:r.Icon.Eye,title:"View All Notifications",onAction:()=>(0,r.launchCommand)({name:"notifications",type:r.LaunchType.UserInitiated})}),(0,a.jsx)(r.MenuBarExtra.Item,{title:"Configure Command",icon:r.Icon.Gear,shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},onAction:()=>(0,r.openCommandPreferences)(),alternate:(0,a.jsx)(r.MenuBarExtra.Item,{title:"Configure Extension",icon:r.Icon.Gear,onAction:r.openExtensionPreferences})})]})]})}var $=class extends Z.default.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}render(){let{error:t}=this.state;if(!t)return this.props.children;if(t.message.includes("OAuth request creation is not available when command is launched in background"))return null;throw t}};function J(){return(0,a.jsx)($,{children:(0,a.jsx)(L,{children:(0,a.jsx)(ge,{})})})}
