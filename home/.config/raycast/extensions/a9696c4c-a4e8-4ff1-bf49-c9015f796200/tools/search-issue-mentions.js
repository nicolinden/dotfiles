"use strict";var M=Object.create;var d=Object.defineProperty;var E=Object.getOwnPropertyDescriptor;var N=Object.getOwnPropertyNames;var U=Object.getPrototypeOf,Q=Object.prototype.hasOwnProperty;var F=(e,t)=>{for(var s in t)d(e,s,{get:t[s],enumerable:!0})},I=(e,t,s,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of N(t))!Q.call(e,r)&&r!==s&&d(e,r,{get:()=>t[r],enumerable:!(n=E(t,r))||n.enumerable});return e};var g=(e,t,s)=>(s=e!=null?M(U(e)):{},I(t||!e||!e.__esModule?d(s,"default",{value:e,enumerable:!0}):s,e)),O=e=>I(d({},"__esModule",{value:!0}),e);var X={};F(X,{default:()=>Z});module.exports=O(X);var P=require("@raycast/api");var y=require("@linear/sdk"),h=require("@raycast/api"),w=require("@raycast/utils"),a=null;async function D(e,t,s,n,r){let T=JSON.stringify({query:s,variables:n}),p=new Headers(t.headers);new Headers(r).forEach((q,j)=>p.set(j,q)),p.set("Content-Type","application/json");let i=await fetch(e,{...t,method:"POST",headers:Object.fromEntries(p.entries()),body:T}),o=i.headers.get("Content-Type")?.startsWith("application/json")?await i.json():await i.text();if(typeof o!="string"&&i.ok&&!o.errors&&o.data)return{...o,headers:i.headers,status:i.status};throw new Error(typeof o=="string"?o:o.errors?.[0]?.message??`GraphQL Error (${i.status})`)}var R=w.OAuthService.linear({scope:"read write",onAuthorize({token:e}){a=new y.LinearClient({accessToken:e,headers:{"public-file-urls-expire-in":"60","linear-raycast-extension-name":h.environment.extensionName}});let t=a.client;t.rawRequest=((s,n,r)=>D(t.url,t.options,s,n,r))}});function m(){if(!a)throw new Error("No linear client initialized");return{linearClient:a,graphQLClient:a.client}}var B=(0,P.getPreferenceValues)();function _({inFilterBlock:e,addComma:t,inParentheses:s}={inFilterBlock:!1,inParentheses:!1,addComma:!0}){return B.shouldHideRedundantIssues?[...s?["("]:[],...t?[", "]:[],...e?[]:["filter: { "],"completedAt: { null: true }, canceledAt: { null: true }",...e?[]:[" }"],...s?[")"]:[]].join(""):""}var C=`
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
`;async function x(e){let{graphQLClient:t}=m(),{data:s}=await t.rawRequest(`
      query($after: String) {
        issues(first: 25, orderBy: updatedAt, after: $after${_()}) {
          nodes {
            ${C}
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    `,{after:e});return{issues:s?.issues.nodes,pageInfo:s?.issues.pageInfo}}async function k(e,t,s=25){let{graphQLClient:n}=m(),{data:r}=await n.rawRequest(`
      query($term: String!, $after: String, $first: Int, $includeArchived: Boolean) {
        searchIssues(first: $first, term: $term, after: $after, includeArchived: $includeArchived) {
          nodes {
            ${C}
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    `,{term:e,after:t,first:s,includeArchived:!1});return{issues:r?.searchIssues.nodes,pageInfo:r?.searchIssues.pageInfo}}var u=g(require("fs")),c=g(require("path")),l=require("@raycast/api"),z=require("@raycast/utils"),W=g(require("node-emoji"));function $(e,t){return e.slice(0,50).map(s=>({title:s.title,description:s.identifier,uri:`linear://issues/${s.id}`,icon:t(s)}))}var G=/^#[0-9a-f]{3,8}$/i;function L(e){return e&&G.test(e)?e.toLowerCase():void 0}function b(e,t){return e.replace(/\b(fill|stroke)="(?!none")[^"]*"/gi,`$1="${t}"`).replace(/--icon-color:\s*#[0-9a-f]{3,8}/gi,`--icon-color: ${t}`)}var V=require("lodash");var f={triage:{light:"light/triage.svg",dark:"dark/triage.svg"},backlog:{light:"light/backlog.svg",dark:"dark/backlog.svg"},unstarted:{light:"light/unstarted.svg",dark:"dark/unstarted.svg"},started:{light:"light/started.svg",dark:"dark/started.svg"},completed:{light:"light/completed.svg",dark:"dark/completed.svg"},canceled:{light:"light/canceled.svg",dark:"dark/canceled.svg"}};var H="#bec2c8";function J(e,t){let s=c.default.join(l.environment.supportPath,"mention-icons",e);try{return u.default.existsSync(s)||(u.default.mkdirSync(c.default.dirname(s),{recursive:!0}),u.default.writeFileSync(s,t())),s}catch{return}}function K(e,t){let s=c.default.join(l.environment.assetsPath,e),n=L(t)??H,r=`${c.default.basename(e,".svg")}-${n.slice(1)}.svg`;return J(r,()=>b(u.default.readFileSync(s,"utf8"),n))??s}function v(e){let t=f[e.state.type]?.light??f.unstarted.light;return K(String(t),e.state.color)}var S=require("@raycast/utils");function A(e){return(0,S.withAccessToken)(R)(e)}var Z=A(async({query:e})=>{let t=e.trim(),{issues:s}=t?await k(t,void 0,50):await x();return $(s??[],v)});
