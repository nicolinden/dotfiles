"use strict";var Vs=Object.create;var kt=Object.defineProperty;var qs=Object.getOwnPropertyDescriptor;var Ws=Object.getOwnPropertyNames;var Qs=Object.getPrototypeOf,Bs=Object.prototype.hasOwnProperty;var zs=(e,t)=>{for(var i in t)kt(e,i,{get:t[i],enumerable:!0})},gi=(e,t,i,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ws(t))!Bs.call(e,s)&&s!==i&&kt(e,s,{get:()=>t[s],enumerable:!(o=qs(t,s))||o.enumerable});return e};var et=(e,t,i)=>(i=e!=null?Vs(Qs(e)):{},gi(t||!e||!e.__esModule?kt(i,"default",{value:e,enumerable:!0}):i,e)),Gs=e=>gi(kt({},"__esModule",{value:!0}),e);var So={};zs(So,{default:()=>Ns});module.exports=Gs(So);var f=require("@raycast/api"),Fs=require("date-fns");var fi=require("@linear/sdk"),Ii=require("@raycast/api"),yi=require("@raycast/utils"),pt=null;async function _s(e,t,i,o,s){let a=JSON.stringify({query:i,variables:o}),l=new Headers(t.headers);new Headers(s).forEach((d,u)=>l.set(u,d)),l.set("Content-Type","application/json");let n=await fetch(e,{...t,method:"POST",headers:Object.fromEntries(l.entries()),body:a}),r=n.headers.get("Content-Type")?.startsWith("application/json")?await n.json():await n.text();if(typeof r!="string"&&n.ok&&!r.errors&&r.data)return{...r,headers:n.headers,status:n.status};throw new Error(typeof r=="string"?r:r.errors?.[0]?.message??`GraphQL Error (${n.status})`)}var Ot=yi.OAuthService.linear({scope:"read write",onAuthorize({token:e}){pt=new fi.LinearClient({accessToken:e,headers:{"public-file-urls-expire-in":"60","linear-raycast-extension-name":Ii.environment.extensionName}});let t=pt.client;t.rawRequest=((i,o,s)=>_s(t.url,t.options,i,o,s))}});function P(){if(!pt)throw new Error("No linear client initialized");return{linearClient:pt,graphQLClient:pt.client}}async function hi(e){let{graphQLClient:t}=P(),{data:i}=await t.rawRequest(`
      mutation {
        notificationArchive(id: "${e}") {
          success
        }
      }
    `);return{success:i?.notificationArchive.success}}async function bt(e){let{graphQLClient:t}=P(),{data:i}=await t.rawRequest(`
      mutation {
        notificationUpdate(id: "${e.id}", input: {readAt: ${e.readAt?`"${e.readAt.toISOString()}"`:null}}) {
          success
        }
      }
    `);return{success:i?.notificationUpdate.success}}var O=require("@raycast/api"),Ts=require("date-fns");var pe=require("date-fns"),Ks=10080*60*1e3;function Me(e){let t=Date.now(),i=Date.now()+Ks,o=new Date(e.startsAt),s=new Date(e.endsAt),a=!e.completedAt&&(0,pe.isBefore)(o,t)&&(0,pe.isAfter)(s,t),l=!e.completedAt&&(0,pe.isBefore)(o,i)&&(0,pe.isAfter)(s,i),n=a?{light:"light/active-cycle.svg",dark:"dark/active-cycle.svg"}:{light:"light/cycle.svg",dark:"dark/cycle.svg"},r=`Cycle ${e.number} (${(0,pe.format)(o,"dd MMM")} - ${(0,pe.format)(s,"dd MMM")})`,d=a?`Active ${r}`:r;return{...e,isActive:a,isNext:l,icon:n,title:d}}function Ce(e){return e.filter(t=>(0,pe.isAfter)(new Date(t.endsAt),Date.now())).map(Me)}var tt=require("@raycast/api"),Pt=require("date-fns");function St(e){let t=(0,Pt.differenceInDays)(e,(0,Pt.startOfToday)()),i=tt.Color.PrimaryText;return t<=7&&(i=tt.Color.Orange),t<=0&&(i=tt.Color.Red),{source:tt.Icon.Calendar,tintColor:i}}var ki={exponential:[0,1,2,4,8,16,32,64],fibonacci:[0,1,2,3,5,8,13,21],linear:[0,1,2,3,4,5,6,7],tShirt:[0,1,2,3,5,8,13,21]},bi={0:"\u2013",1:"XS",2:"S",3:"M",5:"L",8:"XL",13:"XXL",21:"XXXL"};function wt({estimate:e,issueEstimationType:t}){if(!e)return"Not estimated";if(t==="tShirt"){let i=bi[e];return i||String(e)}return String(e)}function it({issueEstimationType:e,issueEstimationAllowZero:t,issueEstimationExtended:i}){if(e==="notUsed")return null;let o=t?0:1,s=i?ki[e].length:6,a=ki[e].slice(o,s);return e==="tShirt"?a.map(l=>({estimate:l,label:bi[l]})):a.map(l=>({estimate:l,label:l!==1?`${l} points`:`${l} point`}))}var Vt=require("@raycast/api");function Ae(e){return e?{source:"linear-icons/milestone.svg",tintColor:Vt.Color.PrimaryText}:{source:"linear-icons/no-milestone.svg",tintColor:Vt.Color.SecondaryText}}var ge={0:{light:"light/priority-no-priority.svg",dark:"dark/priority-no-priority.svg"},1:{light:"light/priority-urgent.svg",dark:"dark/priority-urgent.svg"},2:{light:"light/priority-high.svg",dark:"dark/priority-high.svg"},3:{light:"light/priority-medium.svg",dark:"dark/priority-medium.svg"},4:{light:"light/priority-low.svg",dark:"dark/priority-low.svg"}};var Pi=et(require("fs")),Si=require("@raycast/api"),wi=et(require("node-emoji"));function Ct({icon:e,color:t,fallbackIcon:i}){if(!e)return i;if(/:(.*):/.test(e))return wi.get(e)??i;let s=`${Si.environment.assetsPath}/linear-icons/${e.toLowerCase()}.svg`;return Pi.default.existsSync(s)?{source:s,...t?{tintColor:{light:t,dark:t,adjustContrast:!0}}:{}}:i}function fe(e){return e?Ct({icon:e.icon??void 0,color:e.color??void 0,fallbackIcon:{source:{light:"light/project.svg",dark:"dark/project.svg"}}}):{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}var Ci=require("lodash");var Hs={triage:{light:"light/triage.svg",dark:"dark/triage.svg"},backlog:{light:"light/backlog.svg",dark:"dark/backlog.svg"},unstarted:{light:"light/unstarted.svg",dark:"dark/unstarted.svg"},started:{light:"light/started.svg",dark:"dark/started.svg"},completed:{light:"light/completed.svg",dark:"dark/completed.svg"},canceled:{light:"light/canceled.svg",dark:"dark/canceled.svg"}};function H(e){return{source:Hs[e.type],tintColor:{light:e.color,dark:e.color,adjustContrast:!0}}}function st(e,t=["triage","backlog","unstarted","started","completed","canceled"]){if(e.length===0)return[];let i=(0,Ci.groupBy)(e,o=>o.type);return t.filter(o=>!!i[o]).map(o=>i[o]).flat()}var At=require("@raycast/api"),Ai=require("@raycast/utils");function X(e){return e?{source:e.avatarUrl?encodeURI(e.avatarUrl):(0,Ai.getAvatarIcon)(e.displayName.toUpperCase()),mask:At.Image.Mask.Circle}:At.Icon.Person}var vi=require("@raycast/utils");var Li=require("@raycast/api");async function qt(e,t,i,o,s){let a=o,l=!0,n,r=0;for(;l&&r<s;){let d=await e(n);a=i(a,d),l=t(d)?.hasNextPage,n=t(d)?.endCursor,r++}return a}var Zs=(0,Li.getPreferenceValues)();function Ti({inFilterBlock:e,addComma:t,inParentheses:i}={inFilterBlock:!1,inParentheses:!1,addComma:!0}){return Zs.shouldHideRedundantIssues?[...i?["("]:[],...t?[", "]:[],...e?[]:["filter: { "],"completedAt: { null: true }, canceledAt: { null: true }",...e?[]:[" }"],...i?[")"]:[]].join(""):""}var Ee=`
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
`;async function ot(){let{graphQLClient:e}=P(),{data:t}=await e.rawRequest(`
      query {
        issues(orderBy: createdAt${Ti()}) {
          nodes {
            ${Ee}
          }
        }
      }
    `);return t?.issues.nodes}async function Ri(e){let{graphQLClient:t}=P(),{data:i}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          children${Ti({inParentheses:!0})} {
            nodes {
              ${Ee}
              sortOrder
            }
          }
        }
      }
    `,{issueId:e});if(!i)throw new Error("Cannot find the Linear issue");return i.issue.children.nodes}async function $i(e){let{graphQLClient:t}=P(),{data:i}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          identifier
          title
          branchName
          description
          team {
            name
          }
          labels {
            nodes {
              name
            }
          }
          project {
            name
            description
          }
          parent {
            id
            identifier
            title
            description
          }
          children {
            nodes {
              id
              identifier
              title
              description
            }
          }
        }
      }
    `,{issueId:e});if(!i)throw new Error("Cannot find the Linear issue");return i.issue}async function Di(e){let{graphQLClient:t}=P(),{data:i}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          comments {
            nodes {
              id
              body
              createdAt
              url
              user {
                id
                displayName
                email
                avatarUrl
              }
            }
          }
        }
      }
    `,{issueId:e});if(!i)throw new Error("Cannot find the Linear issue");return i.issue.comments.nodes}async function xi(e){let{graphQLClient:t}=P(),{data:i}=await t.rawRequest(`
      query($issueId: String!) {
        issue(id: $issueId) {
          ${Ee}
          attachments {
            nodes {
              id
              title
              subtitle
              source
              url
              updatedAt
            }
          }
          description
          relations {
            nodes {
              id
              type
              relatedIssue {
                id
                identifier
                title
                state {
                  color
                  type
                }
              }
            }
          }
        }
      }
    `,{issueId:e});if(!i)throw new Error("Cannot find the Linear issue");return i.issue}function Fe(e){let t=e.id,{data:i,error:o,isLoading:s,mutate:a}=(0,vi.useCachedPromise)(xi,[t],{initialData:{...e,description:""}});return{issue:i,issueError:o,isLoadingIssue:s,mutateDetail:a}}var I=require("@raycast/api"),ci=require("date-fns"),Ls=require("react");function U(e){return e instanceof Error?e.message:String(e)}var ji=require("@raycast/utils");function Ne(e=""){let{linearClient:t}=P(),{data:i,error:o,isLoading:s}=(0,ji.useCachedPromise)(async a=>{let l=await t.users(a.trim().length>0?{filter:{name:{containsIgnoreCase:a}}}:void 0);return{users:l?.nodes??[],hasMoreUsers:!!l?.pageInfo?.hasNextPage}},[e],{initialData:[]});return{users:i?.users,supportsUserTypeahead:e.trim().length>0||i?.hasMoreUsers,usersError:o,isLoadingUsers:!i&&!o||s}}var D=require("@raycast/api"),Fi=require("@raycast/utils"),Ni=require("nanoid"),Oe=require("react");async function Ui(e){let{graphQLClient:t}=P(),i=e.title.replace(/"/g,"\\$&"),o=e.description?.replace(/\n/g,"\\n")?.replace(/"/g,"\\$&"),s=`teamId: "${e.teamId}", title: "${i}", description: "${o}", priority: ${e.priority}`;e.stateId&&(s+=`, stateId: "${e.stateId}"`),e.estimate&&(s+=`, estimate: ${e.estimate}`),e.assigneeId&&(s+=`, assigneeId: "${e.assigneeId}"`),e.labelIds&&e.labelIds.length>0&&(s+=`, labelIds: [${e.labelIds.map(l=>`"${l}"`).join(",")}]`),e.dueDate&&(s+=`, dueDate: "${e.dueDate.toISOString()}"`),e.cycleId&&(s+=`, cycleId: "${e.cycleId}"`),e.projectId&&(s+=`, projectId: "${e.projectId}"`),e.projectId&&e.projectMilestoneId&&(s+=`, projectMilestoneId: "${e.projectMilestoneId}"`),e.parentId&&(s+=`, parentId: "${e.parentId}"`);let{data:a}=await t.rawRequest(`
      mutation {
        issueCreate(input: {${s}}) {
          success
          issue {
            ${Ee}
          }
        }
      }
    `);return{success:a?.issueCreate.success,issue:a?.issueCreate.issue}}async function Mi(e){let{graphQLClient:t}=P(),i=e.title.replace(/"/g,"\\$&"),o=e.description?.replace(/\n/g,"\\n").replace(/"/g,"\\$&"),s=`teamId: "${e.teamId}", title: "${i}", description: "${o}", parentId: "${e.parentId}"`;e.stateId&&(s+=`, stateId: "${e.stateId}"`);let{data:a}=await t.rawRequest(`
      mutation {
        issueCreate(input: {${s}}) {
          success
        }
      }
    `);return{success:a?.issueCreate.success}}var Ei=require("@raycast/utils");function he(e,t){let{linearClient:i}=P(),{data:o,error:s,isLoading:a}=(0,Ei.useCachedPromise)(async l=>(await i.workflowStates({filter:{team:{id:{eq:l}}}})).nodes.sort((r,d)=>r.position-d.position),[e],{initialData:[],execute:t?.execute!==!1});return{states:o,isLoadingStates:a,statesError:s}}var oe=require("react/jsx-runtime");function Wt({issue:e}){let{pop:t}=(0,D.useNavigation)(),{states:i}=he(e.team.id),o=(0,Oe.useMemo)(()=>i.filter(R=>R.type==="unstarted")[0],[i]),{issue:s,isLoadingIssue:a}=Fe(e),{data:l,isLoading:n,revalidate:r}=(0,Fi.useAI)(`Act as a product manager for Linear issues. Break down a Linear issue into a list of sub-issues. 
    
Follow these instructions:
- The sub-issues should be actionable.
- Every sub-issue should have a title and description
- Don't repeat the issue title in the description.
- Create as many sub-issues as it makes sense. Don't create too many or too few.

Use this JSON format:
[
  {
    "title": "<title of sub-issue>",
    "description": "<description of sub-issue>"
  },
  ...
]

${s.description?`To give you more context and help in creating sub-issues, here's the Linear issue description:
"""
${s.description}
"""
`:""}

Break down the Linear issue with this title: "${s.title}"`,{execute:!!s&&!a,creativity:.5}),[d,u]=(0,Oe.useState)(!1),[A,M]=(0,Oe.useState)([]);(0,Oe.useEffect)(()=>{if(!(!l||n)){try{let x=/\[[\s\S]*?\]/,R=l.match(x);if(R&&R[0]){let v=JSON.parse(R[0]);M(v.map(p=>({...p,id:(0,Ni.nanoid)(),selected:!0})))}}catch(x){(0,D.showToast)({style:D.Toast.Style.Failure,title:"Failed to parse AI results",message:U(x),primaryAction:{title:"Retry",onAction:r},secondaryAction:{title:"Copy AI Result",onAction:()=>D.Clipboard.copy(l)}})}u(!0)}},[l,n]);async function C(){try{await(0,D.showToast)({style:D.Toast.Style.Animated,title:"Creating sub-issues"});let x=A.filter(R=>R.selected);await Promise.all(x.map(R=>Mi({teamId:s.team.id,title:R.title,description:R.description,parentId:s.id,stateId:o?.id}))),await(0,D.showToast)({style:D.Toast.Style.Success,title:"Created sub-issues"}),t()}catch(x){(0,D.showToast)({style:D.Toast.Style.Failure,title:"Failed to create Sub-Issues",message:U(x)})}}return(0,oe.jsxs)(D.List,{isLoading:n||!d,children:[A?.map(x=>(0,oe.jsx)(D.List.Item,{icon:x.selected?{source:D.Icon.CheckCircle,tintColor:D.Color.Green}:D.Icon.Circle,title:x.title,subtitle:x.description,actions:(0,oe.jsxs)(D.ActionPanel,{children:[(0,oe.jsx)(D.Action,{title:x.selected?"Unselect Sub-Issue":"Select Sub-Issue",icon:x.selected?D.Icon.Circle:{source:D.Icon.CheckCircle,tintColor:D.Color.Green},onAction:()=>M(A.map(R=>R.id===x.id?{...R,selected:!R.selected}:R))}),(0,oe.jsx)(D.Action,{title:"Create Sub-Issues",icon:D.Icon.Plus,onAction:()=>C()}),(0,oe.jsx)(D.Action,{title:"Generate New Sub-Issues",icon:D.Icon.ArrowClockwise,onAction:r})]})},x.title)),(0,oe.jsx)(D.List.EmptyView,{title:"No sub-issues were generated. Try again.",actions:(0,oe.jsx)(D.ActionPanel,{children:(0,oe.jsx)(D.Action,{title:"Retry",icon:D.Icon.ArrowClockwise,onAction:r})})})]})}var S=require("@raycast/api"),Be=require("@raycast/utils"),ft=require("react");async function Oi(e,t){let{graphQLClient:i}=P(),o=[];if(t.teamId&&o.push(`teamId: "${t.teamId}"`),t.title&&o.push(`title: "${t.title.replace(/"/g,"\\$&")}"`),t.description&&o.push(`description: "${t.description.replace(/\n/g,"\\n").replace(/"/g,"\\$&")}"`),t.stateId&&o.push(`stateId: "${t.stateId}"`),typeof t.priority<"u"&&o.push(`priority: ${t.priority}`),typeof t.assigneeId<"u"&&o.push(`assigneeId: ${t.assigneeId?`"${t.assigneeId}"`:null}`),t.labelIds&&o.push(`labelIds: [${t.labelIds.map(a=>`"${a}"`).join(",")}]`),typeof t.estimate<"u"&&o.push(`estimate: ${t.estimate}`),typeof t.dueDate<"u"){let a=t.dueDate?t.dueDate instanceof Date?t.dueDate.toISOString():t.dueDate:null;o.push(`dueDate: ${a?`"${a}"`:null}`)}typeof t.cycleId<"u"&&o.push(`cycleId: ${t.cycleId?`"${t.cycleId}"`:null}`),typeof t.projectId<"u"&&o.push(`projectId: ${t.projectId?`"${t.projectId}"`:null}`),typeof t.projectMilestoneId<"u"&&o.push(`projectMilestoneId: ${t.projectMilestoneId?`"${t.projectMilestoneId}"`:null}`),typeof t.parentId<"u"&&o.push(`parentId: ${t.parentId?`"${t.parentId}"`:null}`);let{data:s}=await i.rawRequest(`
      mutation {
        issueUpdate(id: "${e}", input: {${o.join(", ")}}) {
          success
        }
      }
    `);return{success:s?.issueUpdate.success}}var Vi=require("@raycast/api");function Lt(e,t){let i=t?.logoUrl?encodeURI(t.logoUrl):Vi.Icon.TwoPeople;return Ct({icon:e.icon??void 0,color:e.color??void 0,fallbackIcon:i})}var qi=require("@raycast/utils");function Ve(e,t){let{linearClient:i}=P(),{data:o,error:s,isLoading:a}=(0,qi.useCachedPromise)(async l=>(await i.cycles({filter:{team:{id:{eq:l}}}})).nodes.sort((r,d)=>r.number-d.number),[e],{execute:t?.execute!==!1&&!!e});return{cycles:o,cyclesError:s,isLoadingCycles:!o&&!s||a}}var Wi=require("@raycast/utils");function ke(e,t=[],i){let{data:o,error:s,isLoading:a,mutate:l}=(0,Wi.useCachedPromise)(e,t,i);return{issues:o,issuesError:s,isLoadingIssues:a,mutateList:l}}var zi=require("@raycast/utils");var Qi=require("@raycast/api");var Xs=100,Js=100,Ys=(0,Qi.getPreferenceValues)();function eo(){let e=Number(Ys.labelsLimit),t=Number.isFinite(e)&&e>0?e:Js,i=Math.floor(Math.min(Xs,t)),o=Math.ceil(t/i);return{pageSize:i,pageLimit:o}}async function Bi(e){if(!e)return[];let{pageSize:t,pageLimit:i}=eo(),{graphQLClient:o}=P();return qt(async s=>o.rawRequest(`
          query($teamId: String!, $cursor: String) {
            team(id: $teamId) {
              labels(first: ${t}, after: $cursor) {
                nodes {
                  id
                  name
                  color
                }
                pageInfo {
                  hasNextPage
                  endCursor
                }
              }
            }
          }
        `,{teamId:e,cursor:s}),s=>s.data?.team?.labels?.pageInfo,(s,a)=>s.concat(a.data?.team?.labels?.nodes??[]),[],i)}function qe(e,t){let{data:i,error:o,isLoading:s}=(0,zi.useCachedPromise)(Bi,[e],{execute:t?.execute!==!1&&!!e});return{labels:i,labelsError:o,isLoadingLabels:!i&&!o||s}}var _i=require("@raycast/utils");var to=`
  id
  name
  targetDate
  project {
      id
  }
  sortOrder
  updatedAt
`;async function Gi(e){let{graphQLClient:t}=P();if(e){let{data:i}=await t.rawRequest(`
        query($projectId: String!) {
          project(id: $projectId) {
            projectMilestones {
              nodes {
                ${to}
              }
            }
          }
        }
      `,{projectId:e});return i?.project.projectMilestones.nodes}return null}function We(e,t){let{data:i,error:o,isLoading:s,mutate:a}=(0,_i.useCachedPromise)(Gi,[e],{execute:t?.execute!==!1});return{milestones:i,isLoadingMilestones:!i&&!o||s,milestonesError:o,mutateMilestones:a}}var Hi=require("@raycast/utils");var io=`
  id
  name
  description
  icon
  color
  progress
  url
  status {
    id
    name
    type
    color
  }
  lead {
    id
    displayName
    avatarUrl
    email
  }
  startDate
  targetDate
  members {
    nodes {
      id
    }
  }
  teams {
    nodes {
      key
      id
    }
  }
`;async function Ki({teamId:e,searchText:t="",after:i=null,first:o=null}){let{graphQLClient:s}=P(),a=`
    projects(first: $first, after: $after, filter: { name: { containsIgnoreCase: $searchText } }) {
      nodes {
        ${io}
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  `;if(!e){let{data:r}=await s.rawRequest(`
        query($first: Int, $after: String, $searchText: String) {
          ${a}
        }
      `,{first:o,after:i,searchText:t}),d=r?.projects;return{data:d?.nodes??[],hasMore:!!d?.pageInfo.hasNextPage,cursor:d?.pageInfo.endCursor||null}}let{data:l}=await s.rawRequest(`
      query($teamId: String!, $first: Int, $after: String, $searchText: String) {
        team(id: $teamId) {
          ${a}
        }
      }
    `,{teamId:e,first:o,after:i,searchText:t}),n=l?.team?.projects;return{data:n?.nodes??[],hasMore:!!n?.pageInfo.hasNextPage,cursor:n?.pageInfo.endCursor||null}}function Qe(e,t){let{data:i,error:o,isLoading:s,mutate:a,pagination:l}=(0,Hi.useCachedPromise)((n,r)=>d=>Ki({teamId:n,searchText:r,after:d.cursor,first:t?.pageSize}),[e,t?.searchText],{execute:t?.execute!==!1,keepPreviousData:!0});return{projects:i,isLoadingProjects:!i&&!o||s,projectsError:o,mutateProjects:a,pagination:l}}var Ji=require("@raycast/utils");var Zi=require("lodash");async function Xi(e=""){let{graphQLClient:t,linearClient:i}=P(),o=await i.viewer,{data:s}=await t.rawRequest(`
      query($userId: String!, $query: String!) {
        organization {
          logoUrl
        }
        teams(filter: {name: {containsIgnoreCase: $query}}) {
          nodes {
            id
            name
            icon
            color
            key
            membership(userId: $userId) {
              sortOrder
            }
            issueEstimationType
            issueEstimationAllowZero
            issueEstimationExtended
            activeCycle {
              id
              number
            }
          }
          pageInfo {
            hasNextPage
          }
        }
      }
    `,{userId:o.id,query:e}),a=(0,Zi.sortBy)(s?.teams.nodes??[],r=>r.membership?.sortOrder??1/0),l=s?.organization,n=!!s?.teams.pageInfo.hasNextPage;return{teams:a,organization:l,hasMoreTeams:n}}function gt(e=""){let{data:t,error:i,isLoading:o}=(0,Ji.useCachedPromise)(Xi,[e]);return{teams:t?.teams,org:t?.organization,teamsError:i,isLoadingTeams:!t&&!i||o,supportsTeamTypeahead:e.trim().length>0||t?.hasMoreTeams}}var T=require("react/jsx-runtime");function Qt(e){let{pop:t}=(0,S.useNavigation)(),{issue:i,isLoadingIssue:o,mutateDetail:s}=Fe(e.issue),[a,l]=(0,ft.useState)(""),{teams:n,org:r,supportsTeamTypeahead:d,isLoadingTeams:u}=gt(a),A=n&&n.length>1,[M,C]=(0,ft.useState)(""),{users:x,supportsUserTypeahead:R,isLoadingUsers:v}=Ne(M),{handleSubmit:p,itemProps:k,values:b,setValue:F}=(0,Be.useForm)({async onSubmit(g){let te=await(0,S.showToast)({style:S.Toast.Style.Animated,title:"Editing issue"});try{let ye={teamId:g.teamId||e.issue.team.id,title:g.title,description:g.description,stateId:g.stateId,labelIds:g.labelIds,dueDate:g.dueDate,...j&&g.estimate?{estimate:parseInt(g.estimate)}:{},...g.assigneeId?{assigneeId:g.assigneeId}:{},...g.cycleId?{cycleId:g.cycleId}:{},...g.projectId?{projectId:g.projectId}:{},...g.milestoneId?{projectMilestoneId:g.milestoneId}:{},...g.parentId?{parentId:g.parentId}:{},priority:parseInt(g.priority)},{success:mt}=await Oi(i.id,ye);mt&&(te.style=S.Toast.Style.Success,te.title=`Edited Issue \u2022 ${i.identifier}`,t(),s(),e.mutateList&&e.mutateList(),e.mutateSubIssues&&e.mutateSubIssues())}catch(ye){te.style=S.Toast.Style.Failure,te.title="Failed to edit issue",te.message=U(ye)}},validation:{teamId:A?Be.FormValidation.Required:void 0,title:Be.FormValidation.Required,stateId:Be.FormValidation.Required,priority:Be.FormValidation.Required},initialValues:{teamId:e.issue.team.id,title:e.issue.title,description:i.description??void 0,priority:String(e.issue.priority),stateId:e.issue.state.id,estimate:e.issue.estimate?String(e.issue.estimate):void 0,assigneeId:e.issue.assignee?.id,labelIds:e.issue.labels.nodes.map(g=>g.id),dueDate:i.dueDate?new Date(i.dueDate):null,cycleId:e.issue.cycle?.id,projectId:e.issue.project?.id,milestoneId:e.issue.projectMilestone?.id,parentId:e.issue.parent?.id}});(0,ft.useEffect)(()=>{F("description",i.description||""),F("dueDate",i.dueDate?new Date(i.dueDate):null)},[i]);let de=!!b.teamId&&b.teamId.trim().length>0,{states:ie}=he(b.teamId,{execute:de}),{labels:K}=qe(b.teamId,{execute:de}),{cycles:Y}=Ve(b.teamId,{execute:de}),{issues:me}=ke(ot,[],{execute:de}),{projects:se}=Qe(b.teamId,{execute:de}),{milestones:h}=We(b.projectId,{execute:!!b.projectId}),$=n?.find(g=>g.id===b.teamId),j=$?it({issueEstimationType:$.issueEstimationType,issueEstimationAllowZero:$.issueEstimationAllowZero,issueEstimationExtended:$.issueEstimationExtended}):null,ee=st(ie||[]),ve=ie&&ie.length>0,Xe=e.priorities&&e.priorities.length>0,Je=K&&K.length>0,J=Y&&Y.length>0,q=se&&se.length>0,G=h&&h.length>0,ht=me&&me.length>0;return(0,T.jsxs)(S.Form,{actions:(0,T.jsx)(S.ActionPanel,{children:(0,T.jsx)(S.Action.SubmitForm,{onSubmit:p,title:"Edit Issue"})}),isLoading:u||o||v,children:[(d||A)&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(S.Form.Dropdown,{title:"Team",...k.teamId,...d&&{onSearchTextChange:l,isLoading:u,throttle:!0},children:n?.map(g=>(0,T.jsx)(S.Form.Dropdown.Item,{title:g.name,value:g.id,icon:Lt(g,r)},g.id))}),(0,T.jsx)(S.Form.Separator,{})]}),(0,T.jsx)(S.Form.TextField,{title:"Title",placeholder:"Issue title",autoFocus:!0,...k.title}),(0,T.jsx)(S.Form.TextArea,{title:"Description",placeholder:"Add some details (supports Markdown, e.g. **bold**)",...k.description}),(0,T.jsx)(S.Form.Dropdown,{title:"Status",...k.stateId,children:ve?ee.map(g=>(0,T.jsx)(S.Form.Dropdown.Item,{title:g.name,value:g.id,icon:H(g)},g.id)):null}),(0,T.jsx)(S.Form.Dropdown,{title:"Priority",...k.priority,children:Xe?e.priorities?.map(({priority:g,label:te})=>(0,T.jsx)(S.Form.Dropdown.Item,{title:te,value:String(g),icon:{source:ge[g]}},g)):null}),(0,T.jsxs)(S.Form.Dropdown,{title:"Assignee",...k.assigneeId,...R&&{onSearchTextChange:C,isLoading:v,throttle:!0},children:[(0,T.jsx)(S.Form.Dropdown.Item,{title:"Unassigned",value:"",icon:S.Icon.Person}),x?.map(g=>(0,T.jsx)(S.Form.Dropdown.Item,{title:g.name,value:g.id,icon:X(g)},g.id))]}),(0,T.jsx)(S.Form.TagPicker,{title:"Labels",...k.labelIds,placeholder:"Add label",children:Je?K.map(({id:g,name:te,color:ye})=>(0,T.jsx)(S.Form.TagPicker.Item,{title:te,value:g,icon:{source:S.Icon.Dot,tintColor:ye}},g)):null}),j?(0,T.jsxs)(S.Form.Dropdown,{title:"Estimate",...k.estimate,children:[(0,T.jsx)(S.Form.Dropdown.Item,{title:"No estimate",value:"",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}),j.map(({estimate:g,label:te})=>(0,T.jsx)(S.Form.Dropdown.Item,{title:te,value:String(g),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}},g))]}):null,(0,T.jsx)(S.Form.DatePicker,{title:"Due Date",type:S.Form.DatePicker.Type.Date,...k.dueDate}),J||q||ht?(0,T.jsx)(S.Form.Separator,{}):null,J?(0,T.jsxs)(S.Form.Dropdown,{title:"Cycle",...k.cycleId,children:[(0,T.jsx)(S.Form.Dropdown.Item,{title:"No Cycle",value:"",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),Ce(Y).map(g=>(0,T.jsx)(S.Form.Dropdown.Item,{title:g.title,value:g.id,icon:{source:g.icon}},g.id))]}):null,q?(0,T.jsxs)(S.Form.Dropdown,{title:"Project",...k.projectId,children:[(0,T.jsx)(S.Form.Dropdown.Item,{title:"No Project",value:"",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}),se.map(g=>(0,T.jsx)(S.Form.Dropdown.Item,{title:`${g.name} (${g.status.name})`,value:g.id,icon:fe(g)},g.id))]}):null,G?(0,T.jsxs)(S.Form.Dropdown,{title:"Milestone",storeValue:!0,...k.milestoneId,children:[(0,T.jsx)(S.Form.Dropdown.Item,{title:"No Milestone",value:"",icon:{source:"linear-icons/no-milestone.svg"}}),h.map(g=>(0,T.jsx)(S.Form.Dropdown.Item,{title:`${g.name}  (${g.targetDate||"No Target Date"})`,value:g.id,icon:Ae(g)},g.id))]}):null,ht?(0,T.jsxs)(S.Form.Dropdown,{title:"Parent",...k.parentId,children:[(0,T.jsx)(S.Form.Dropdown.Item,{title:"No Issue",value:"",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),me.map(g=>(0,T.jsx)(S.Form.Dropdown.Item,{title:`${g.identifier} - ${g.title}`,value:g.id,icon:H(g.state)},g.id))]}):null]})}var re=require("@raycast/api"),ts=require("date-fns");var W=require("@raycast/api"),es=require("@raycast/utils");var Yi=require("fs/promises"),Bt=et(require("path"));var so="application/octet-stream",oo={".apng":"image/apng",".avif":"image/avif",".bmp":"image/bmp",".csv":"text/csv",".doc":"application/msword",".docx":"application/vnd.openxmlformats-officedocument.wordprocessingml.document",".gif":"image/gif",".gz":"application/gzip",".heic":"image/heic",".heif":"image/heif",".ico":"image/x-icon",".jpeg":"image/jpeg",".jpg":"image/jpeg",".json":"application/json",".md":"text/markdown",".mov":"video/quicktime",".mp3":"audio/mpeg",".mp4":"video/mp4",".pdf":"application/pdf",".png":"image/png",".ppt":"application/vnd.ms-powerpoint",".pptx":"application/vnd.openxmlformats-officedocument.presentationml.presentation",".svg":"image/svg+xml",".tar":"application/x-tar",".tif":"image/tiff",".tiff":"image/tiff",".txt":"text/plain",".webm":"video/webm",".webp":"image/webp",".xls":"application/vnd.ms-excel",".xlsx":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",".zip":"application/zip"};function ro(e){return oo[Bt.default.extname(e).toLowerCase()]??so}async function no(e){let{graphQLClient:t}=P(),i=await(0,Yi.readFile)(e),o=ro(e),s=Bt.default.basename(e),{data:a}=await t.rawRequest(`
      mutation FileUpload($size: Int!, $contentType: String!, $filename: String!) {
        fileUpload(size: $size, contentType: $contentType, filename: $filename) {
          success
          uploadFile {
            headers {
              key
              value
            }
            uploadUrl
            assetUrl
          }
        }
      }
    `,{size:i.byteLength,contentType:o,filename:s}),l=a?.fileUpload.uploadFile;if(!a?.fileUpload.success||!l)throw new Error(`Failed to request an upload URL for "${s}"`);let n=new Headers({"Content-Type":o,"Cache-Control":"public, max-age=31536000"});l.headers.forEach(({key:d,value:u})=>n.set(d,u));let r=await fetch(l.uploadUrl,{method:"PUT",headers:n,body:i});if(!r.ok)throw new Error(`Failed to upload "${s}": ${r.status} ${r.statusText}`);return{assetUrl:l.assetUrl,contentType:o,name:s}}async function Tt(e){let{linearClient:t}=P(),i=await no(e.url),o=await t.createAttachment({issueId:e.issueId,title:i.name,url:i.assetUrl});return{success:o.success,id:o.attachmentId}}async function Rt(e){let{linearClient:t}=P(),i=await t.attachmentLinkURL(e.issueId,e.url);return{success:i.success,id:i.attachmentId}}function $t(e){let t=e.split(`
`),i=/https?:\/\/\S+/,o=t.map(s=>s.trim()).filter(s=>i.test(s));return Array.from(new Set(o))}var Le=require("react/jsx-runtime");function Dt({issue:{id:e,title:t,identifier:i}}){let{pop:o}=(0,W.useNavigation)(),{reset:s,itemProps:a,handleSubmit:l}=(0,es.useForm)({onSubmit:async n=>{let r=await(0,W.showToast)({style:W.Toast.Style.Animated,title:"Attaching links"}),d=$t(n.links);if(d.length===0&&n.attachments.length===0){r.style=W.Toast.Style.Failure,r.title="No links or attachments provided";return}if(d.length>0){let u=d.length===1?"link":"links";try{await Promise.all(d.map(A=>Rt({issueId:e,url:A}))),r.style=W.Toast.Style.Success,r.title=`Successfully attached ${u}`}catch(A){r.style=W.Toast.Style.Failure,r.title=`Failed attaching ${u}`,r.message=U(A)}}if(n.attachments.length>0){let u=n.attachments.length===1?"attachment":"attachments";try{r.style=W.Toast.Style.Animated,r.title=`Uploading ${u}\u2026`,await Promise.all(n.attachments.map(A=>Tt({issueId:e,url:A}))),r.style=W.Toast.Style.Success,r.title=`Successfully uploaded ${u}`}catch(A){r.style=W.Toast.Style.Failure,r.title=`Failed uploading ${u}`,r.message=U(A)}}s({attachments:[],links:""}),o()},initialValues:{links:""}});return(0,Le.jsxs)(W.Form,{actions:(0,Le.jsx)(W.ActionPanel,{children:(0,Le.jsx)(W.Action.SubmitForm,{onSubmit:l,icon:W.Icon.NewDocument,title:"Attach"})}),navigationTitle:"Add Attachments and Links",children:[(0,Le.jsx)(W.Form.Description,{title:"Issue",text:`[${i}] ${t}`}),(0,Le.jsx)(W.Form.FilePicker,{title:"Attachment",...a.attachments}),(0,Le.jsx)(W.Form.TextArea,{title:"Links",placeholder:`https://a.com
https://b.com
New link(s) on separate line(s)`,...a.links})]})}var Te=require("react/jsx-runtime");function zt({attachments:e,issue:t}){return(0,Te.jsx)(re.List,{navigationTitle:`Links for ${t.identifier}`,children:e.map(i=>{let o=new Date(i.updatedAt);return(0,Te.jsx)(re.List.Item,{icon:i.source?.imageUrl??re.Icon.Link,title:i.title,subtitle:i.subtitle,accessories:[{date:o,tooltip:`Updated: ${(0,ts.format)(o,"EEEE d MMMM yyyy 'at' HH:mm")}`}],actions:(0,Te.jsxs)(re.ActionPanel,{children:[(0,Te.jsx)(re.Action.OpenInBrowser,{url:i.url}),(0,Te.jsx)(re.Action.Push,{title:"Add Attachments and Links",icon:re.Icon.NewDocument,target:(0,Te.jsx)(Dt,{issue:t})})]})},i.id)})})}var z=require("@raycast/api"),is=require("react");var It=require("react/jsx-runtime");function ze({comment:e,issue:t,mutateComments:i}){let{linearClient:o}=P(),{pop:s}=(0,z.useNavigation)(),[a,l]=(0,is.useState)(e?e.body:"");async function n(){await(0,z.showToast)({style:z.Toast.Style.Animated,title:`${e?"Updating":"Adding"} comment`});try{e?await o.updateComment(e.id,{body:a}):await o.createComment({body:a,issueId:t.id}),await(0,z.showToast)({style:z.Toast.Style.Success,title:`${e?"Updated":"Added"} comment`}),s(),i&&i()}catch(r){(0,z.showToast)({style:z.Toast.Style.Failure,title:`Failed to ${e?"update":"add"} comment`,message:U(r)})}}return(0,It.jsx)(z.Form,{actions:(0,It.jsx)(z.ActionPanel,{children:(0,It.jsx)(z.Action.SubmitForm,{title:e?"Edit Comment":"Add Comment",onSubmit:n,icon:e?z.Icon.Pencil:z.Icon.Plus})}),children:(0,It.jsx)(z.Form.TextArea,{id:"comment",title:"Comment",placeholder:"Leave a comment",value:a,onChange:l})})}var w=require("@raycast/api"),as=require("date-fns"),ls=et(require("remove-markdown"));var ss=require("@raycast/utils");function Gt(e){let{data:t,error:i,isLoading:o,mutate:s}=(0,ss.useCachedPromise)(Di,[e]);return{comments:t,commentsError:i,isLoadingComments:o,mutateComments:s}}var os=require("@raycast/utils");function Ge(){let{linearClient:e}=P(),{data:t,error:i,isLoading:o}=(0,os.useCachedPromise)(()=>e.viewer);return{me:t,meError:i,isLoadingMe:!t&&!i||o}}var Kt=require("@raycast/api");var rs=require("@raycast/api"),_t=!1;async function ns(){_t=!!(await(0,rs.getApplications)()).find(i=>i.bundleId==="com.linear")}var Ht=require("react/jsx-runtime");function Ie({title:e,url:t,...i}){return _t?(0,Ht.jsx)(Kt.Action.Open,{title:`${e||"Open"} in Linear`,icon:"linear-app-icon.png",target:t,application:"Linear",...i}):(0,Ht.jsx)(Kt.Action.OpenInBrowser,{url:t,title:`${e||"Open"} in Browser`})}var Q=require("react/jsx-runtime");function Zt({issue:e}){let{linearClient:t}=P(),{me:i,isLoadingMe:o}=Ge(),{comments:s,isLoadingComments:a,mutateComments:l}=Gt(e.id);async function n(r){if(await(0,w.confirmAlert)({title:"Delete Comment",message:"Are you sure you want to delete this comment?",icon:{source:w.Icon.Trash,tintColor:w.Color.Red}}))try{await(0,w.showToast)({style:w.Toast.Style.Animated,title:"Deleting comment"}),await l(t.deleteComment(r),{optimisticUpdate(d){return d&&d?.filter(u=>u.id!==r)}}),await(0,w.showToast)({style:w.Toast.Style.Success,title:"Deleted comment"})}catch(d){(0,w.showToast)({style:w.Toast.Style.Failure,title:"Failed to delete comment",message:U(d)})}}return(0,Q.jsxs)(w.List,{isLoading:a||o,navigationTitle:`${e.identifier} \u2022 Comments`,searchBarPlaceholder:"Filter by user or comment content",isShowingDetail:!0,children:[(0,Q.jsx)(w.List.EmptyView,{title:"No comments",description:"This issue doesn't have any comments.",actions:(0,Q.jsx)(w.ActionPanel,{children:(0,Q.jsx)(w.Action.Push,{title:"Add Comment",icon:w.Icon.Plus,target:(0,Q.jsx)(ze,{issue:e,mutateComments:l})})})}),s?.map(r=>{let d=new Date(r.createdAt);return(0,Q.jsx)(w.List.Item,{title:r.user.displayName,subtitle:r.body,icon:X(r.user),keywords:(0,ls.default)(r.body).replace(/\n/g," ").split(" "),accessories:[{date:d,tooltip:`Created: ${(0,as.format)(d,"EEEE d MMMM yyyy 'at' HH:mm")}`}],detail:(0,Q.jsx)(w.List.Item.Detail,{markdown:r.body}),actions:(0,Q.jsxs)(w.ActionPanel,{children:[(0,Q.jsx)(Ie,{title:"Open Comment",url:r.url}),i?.id===r.user.id?(0,Q.jsxs)(w.ActionPanel.Section,{children:[(0,Q.jsx)(w.Action.Push,{title:"Edit Comment",icon:w.Icon.Pencil,shortcut:w.Keyboard.Shortcut.Common.Edit,target:(0,Q.jsx)(ze,{issue:e,comment:r,mutateComments:l})}),(0,Q.jsx)(w.Action,{title:"Delete Comment",icon:w.Icon.Trash,style:w.Action.Style.Destructive,shortcut:w.Keyboard.Shortcut.Common.Remove,onAction:()=>n(r.id)})]}):null,(0,Q.jsx)(w.ActionPanel.Section,{children:(0,Q.jsx)(w.Action.Push,{title:"Add Comment",icon:w.Icon.Plus,shortcut:{macOS:{modifiers:["cmd","shift"],key:"n"},Windows:{modifiers:["ctrl","shift"],key:"n"}},target:(0,Q.jsx)(ze,{issue:e,mutateComments:l})})}),(0,Q.jsxs)(w.ActionPanel.Section,{children:[(0,Q.jsx)(w.Action.CopyToClipboard,{icon:w.Icon.Clipboard,content:r.url,title:"Copy Comment URL",shortcut:w.Keyboard.Shortcut.Common.CopyPath}),(0,Q.jsx)(w.Action.CopyToClipboard,{icon:w.Icon.Clipboard,content:r.body,title:"Copy Comment",shortcut:{macOS:{modifiers:["cmd","shift"],key:"'"},Windows:{modifiers:["ctrl","shift"],key:"'"}}})]}),(0,Q.jsx)(w.ActionPanel.Section,{children:(0,Q.jsx)(w.Action,{title:"Refresh",icon:w.Icon.ArrowClockwise,shortcut:w.Keyboard.Shortcut.Common.Refresh,onAction:l})})]})},r.id)})]})}var He=require("@raycast/api");var cs=require("@raycast/utils");function yt(){let{linearClient:e}=P(),{data:t,error:i,isLoading:o}=(0,cs.useCachedPromise)(()=>e.issuePriorityValues,[],{initialData:[]});return{priorities:t,prioritiesError:i,isLoadingPriorities:!t&&!i||o}}var c=require("@raycast/api"),_e=require("@raycast/utils"),Re=require("react");function Xt(e={}){return{title:"",description:"",stateId:"",priority:"",assigneeId:"",labelIds:[],estimate:"",dueDate:null,cycleId:"",projectId:"",milestoneId:"",...e}}function ao(e){if(typeof e=="string")try{let t=JSON.parse(e);return typeof t=="object"&&t!==null?t:{}}catch{return{}}return typeof e=="object"&&e!==null?e:{}}function be(e){return typeof e=="string"?e:void 0}function us(e){return typeof e=="number"?String(e):be(e)}function ds(e){if(!Array.isArray(e))return;let t=e.filter(i=>typeof i=="string");return t.length>0?t:void 0}function lo(e){if(typeof e!="string")return;let t=new Date(e);return Number.isNaN(t.getTime())?void 0:t}function ms(e,t={}){let i=ao(e.templateData),o=Xt(t),s=ds(i.labelIds)??ds(i.labels);return{title:be(i.title)??o.title,description:be(i.description)??be(e.description)??o.description,stateId:be(i.stateId)??be(i.statusId)??o.stateId,priority:us(i.priority)??o.priority,assigneeId:be(i.assigneeId)??o.assigneeId,labelIds:s??o.labelIds,estimate:us(i.estimate)??o.estimate,dueDate:i.dueDate!==void 0?lo(i.dueDate)??null:o.dueDate,cycleId:be(i.cycleId)??o.cycleId,projectId:be(i.projectId)??o.projectId,milestoneId:o.milestoneId}}var fs=require("@raycast/utils");var ps=`
  id
  name
  description
  icon
  color
  sortOrder
  type
  archivedAt
  templateData
  team {
    id
  }
`;function co(e,t){let i=e.type.toLowerCase()==="issue",o=!e.team||e.team.id===t;return i&&!e.archivedAt&&o}function uo(e,t){return(e.sortOrder??0)-(t.sortOrder??0)||e.name.localeCompare(t.name)}async function gs(e){if(!e)return[];let{graphQLClient:t}=P(),{data:i}=await t.rawRequest(`
      query IssueTemplates($teamId: String!, $first: Int) {
        organization {
          templates(first: $first) {
            nodes {
              ${ps}
            }
          }
        }
        team(id: $teamId) {
          templates(first: $first) {
            nodes {
              ${ps}
            }
          }
        }
      }
    `,{teamId:e,first:100});return[...i?.organization?.templates?.nodes??[],...i?.team?.templates?.nodes??[]].filter((s,a,l)=>l.findIndex(n=>n.id===s.id)===a).filter(s=>co(s,e)).sort(uo)}function Jt(e,t){let{data:i,error:o,isLoading:s}=(0,fs.useCachedPromise)(gs,[e],{execute:t?.execute!==!1&&!!e});return{issueTemplates:i,issueTemplatesError:o,isLoadingIssueTemplates:!i&&!o||s}}var y=require("react/jsx-runtime");function mo(e,t){return e==="url"?{title:"Copy Issue URL",onAction:()=>c.Clipboard.copy(t.url)}:e==="id-as-link"?{title:"Copy Issue ID as Link",onAction:()=>c.Clipboard.copy({text:`[${t.identifier}](${t.url})`,html:`<a href="${t.url}">${t.identifier}</a>`})}:e==="title"?{title:"Copy Issue Title",onAction:()=>c.Clipboard.copy(t.title)}:e==="title-as-link"?{title:"Copy Issue Title as Link",onAction:()=>c.Clipboard.copy({text:`[${t.title}](${t.url})`,html:`<a href="${t.url}">${t.title}</a>`})}:{title:"Copy Issue ID",onAction:()=>c.Clipboard.copy(t.identifier)}}function Yt(e){let{push:t}=(0,c.useNavigation)(),{autofocusField:i,copyToastAction:o}=(0,c.getPreferenceValues)(),[s,a]=(0,Re.useState)(""),{teams:l,org:n,supportsTeamTypeahead:r,isLoadingTeams:d}=gt(s),u=l&&l.length>1,[A,M]=(0,Re.useState)(""),{users:C,supportsUserTypeahead:x,isLoadingUsers:R}=Ne(A),{handleSubmit:v,itemProps:p,values:k,setValue:b,focus:F,reset:de,setValidationError:ie}=(0,_e.useForm)({async onSubmit(m){let E=await(0,c.showToast)({style:c.Toast.Style.Animated,title:"Creating issue"}),we=u?m.teamId:l?.[0]?.id;if(!we)return ie("teamId","The team is required."),!1;try{let Z={teamId:we,title:m.title,description:m.description||"",stateId:m.stateId,labelIds:m.labelIds,dueDate:m.dueDate,...q&&m.estimate?{estimate:parseInt(m.estimate)}:{},...m.assigneeId?{assigneeId:m.assigneeId}:{},...m.cycleId?{cycleId:m.cycleId}:{},...m.projectId?{projectId:m.projectId}:{},...m.milestoneId?{projectMilestoneId:m.milestoneId}:{},...m.parentId?{parentId:m.parentId}:{},priority:parseInt(m.priority)},{success:Ft,issue:Ye}=await Ui(Z);if(Ft&&Ye){E.style=c.Toast.Style.Success,E.title=`Created Issue \u2022 ${Ye?.identifier}`,E.primaryAction={title:"Open Issue",shortcut:c.Keyboard.Shortcut.Common.OpenWith,onAction:async()=>{t((0,y.jsx)(Ke,{issue:Ye,priorities:e.priorities,me:e.me})),await E.hide()}},E.secondaryAction={shortcut:c.Keyboard.Shortcut.Common.Copy,...mo(o,Ye)},de({templateId:"",title:"",description:"",estimate:"",labelIds:[],dueDate:null,parentId:"",attachments:[],links:""}),F(u&&i?i:"title");let Nt=$t(m.links);if(Nt.length>0){let je=Nt.length===1?"link":"links";try{E.message=`Attaching ${je}\u2026`,await Promise.all(Nt.map(Ue=>Rt({issueId:Ye.id,url:Ue}))),E.message=`Successfully attached ${je}`}catch(Ue){E.style=c.Toast.Style.Failure,E.title=`Failed attaching ${je}`,E.message=U(Ue)}}if(m.attachments.length>0){let je=m.attachments.length===1?"attachment":"attachments";try{E.message=`Uploading ${je}\u2026`,await Promise.all(m.attachments.map(Ue=>Tt({issueId:Ye.id,url:Ue}))),E.message=`Successfully uploaded ${je}`}catch(Ue){E.style=c.Toast.Style.Failure,E.title=`Failed uploading ${je}`,E.message=U(Ue)}}}}catch(Z){E.style=c.Toast.Style.Failure,E.title="Failed to create issue",E.message=U(Z)}b("teamId",we)},validation:{teamId:u?_e.FormValidation.Required:void 0,title:_e.FormValidation.Required,stateId:_e.FormValidation.Required,priority:_e.FormValidation.Required},initialValues:{templateId:e.draftValues?.templateId||"",teamId:e.draftValues?.teamId||e.teamId,title:e.draftValues?.title,description:e.draftValues?.description,priority:e.draftValues?.priority,stateId:e.draftValues?.stateId,estimate:e.draftValues?.estimate,assigneeId:e.draftValues?.assigneeId||e.assigneeId,labelIds:e.draftValues?.labelIds||[],dueDate:e.draftValues?.dueDate,cycleId:e.draftValues?.cycleId||e.cycleId,projectId:e.draftValues?.projectId||e.projectId,milestoneId:e.draftValues?.milestoneId||e.milestoneId,parentId:e.draftValues?.parentId||e.parentId,links:e.draftValues?.links||""}}),K=!!k.teamId&&k.teamId.trim().length>0,{issueTemplates:Y,isLoadingIssueTemplates:me}=Jt(k.teamId,{execute:K}),{states:se}=he(k.teamId,{execute:K}),{labels:h}=qe(k.teamId,{execute:K}),{cycles:$}=Ve(k.teamId,{execute:K}),{issues:j}=ke(ot,[],{execute:K}),{projects:ee}=Qe(k.teamId,{execute:K}),{milestones:ve}=We(k.projectId,{execute:!!k.projectId});(0,Re.useEffect)(()=>{l?.length===1&&b("teamId",l[0].id)},[l]);let Xe=(0,Re.useRef)(!1);(0,Re.useEffect)(()=>{if(!Xe.current){Xe.current=!0;return}Je("")},[k.teamId]);function Je(m){b("templateId",m);let E=Y?.find(Ft=>Ft.id===m),we={assigneeId:e.assigneeId||"",cycleId:e.cycleId||"",projectId:e.projectId||"",milestoneId:e.milestoneId||""},Z=E?ms(E,we):Xt(we);b("title",Z.title),b("description",Z.description),b("stateId",Z.stateId),b("priority",Z.priority),b("assigneeId",Z.assigneeId),b("labelIds",Z.labelIds),b("estimate",Z.estimate),b("dueDate",Z.dueDate),b("cycleId",Z.cycleId),b("projectId",Z.projectId),b("milestoneId",Z.milestoneId??"")}let J=l?.find(m=>m.id===k.teamId),q=J?it({issueEstimationType:J.issueEstimationType,issueEstimationAllowZero:J.issueEstimationAllowZero,issueEstimationExtended:J.issueEstimationExtended}):null,G=st(se||[]),ht=se&&se.length>0,g=e.priorities&&e.priorities.length>0,te=h&&h.length>0,ye=$&&$.length>0,mt=ee&&ee.length>0,pi=ve&&ve.length>0,Et=j&&j.length>0,Os=Y&&Y.length>0;return(0,y.jsxs)(c.Form,{enableDrafts:e.enableDrafts,actions:(0,y.jsxs)(c.ActionPanel,{children:[(0,y.jsx)(c.Action.SubmitForm,{icon:c.Icon.Plus,onSubmit:v,title:"Create Issue"}),(0,y.jsxs)(c.ActionPanel.Section,{children:[(0,y.jsx)(c.Action,{title:"Focus Title",icon:c.Icon.TextInput,onAction:()=>F("title"),shortcut:c.Keyboard.Shortcut.Common.Edit}),(0,y.jsx)(c.Action,{title:"Focus Description",icon:c.Icon.TextInput,onAction:()=>F("description"),shortcut:{modifiers:["ctrl"],key:"e"}}),(0,y.jsx)(c.Action,{title:"Focus Status",icon:c.Icon.Circle,onAction:()=>F("stateId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"s"},Windows:{modifiers:["ctrl","shift"],key:"s"}}}),(0,y.jsx)(c.Action,{title:"Focus Priority",icon:c.Icon.LevelMeter,onAction:()=>F("priority"),shortcut:c.Keyboard.Shortcut.Common.Pin}),(0,y.jsx)(c.Action,{title:"Focus Assignee",icon:c.Icon.AddPerson,onAction:()=>F("assigneeId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}}}),q?(0,y.jsx)(c.Action,{title:"Focus Estimate",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},onAction:()=>F("estimate"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"e"},Windows:{modifiers:["ctrl","shift"],key:"e"}}}):null,(0,y.jsx)(c.Action,{title:"Focus Due Date",icon:c.Icon.Calendar,onAction:()=>F("dueDate"),shortcut:{macOS:{modifiers:["opt","shift"],key:"d"},Windows:{modifiers:["alt","shift"],key:"d"}}}),(0,y.jsx)(c.Action,{title:"Focus Labels",icon:c.Icon.Tag,onAction:()=>F("labelIds"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}}}),ye?(0,y.jsx)(c.Action,{title:"Focus Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},onAction:()=>F("cycleId"),shortcut:c.Keyboard.Shortcut.Common.Copy}):null,mt?(0,y.jsx)(c.Action,{title:"Focus Project",icon:{source:{light:"light/project.svg",dark:"dark/project.svg"}},onAction:()=>F("projectId"),shortcut:{modifiers:["ctrl","shift"],key:"p"}}):null,pi?(0,y.jsx)(c.Action,{title:"Focus Milestone",icon:{source:{light:"light/milestone.svg",dark:"dark/milestone.svg"}},onAction:()=>F("milestoneId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}}}):null,Et?(0,y.jsx)(c.Action,{title:"Focus Parent Issue",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}},onAction:()=>F("parentId"),shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}}}):null,(0,y.jsx)(c.Action,{title:"Focus Attachments",icon:c.Icon.NewDocument,onAction:()=>F("attachments"),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"a"},Windows:{modifiers:["ctrl","alt","shift"],key:"a"}}}),(0,y.jsx)(c.Action,{title:"Focus Links",icon:c.Icon.Link,onAction:()=>F("links"),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"l"},Windows:{modifiers:["ctrl","alt","shift"],key:"l"}}})]})]}),isLoading:d||R||e.isLoading,children:[(r||u)&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(c.Form.Dropdown,{title:"Team",storeValue:!0,...p.teamId,...r&&{onSearchTextChange:a,isLoading:d,throttle:!0},children:l?.map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:m.name,value:m.id,icon:Lt(m,n)},m.id))}),(0,y.jsx)(c.Form.Separator,{})]}),K&&(me||Os)?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(c.Form.Dropdown,{id:"templateId",title:"Template",value:k.templateId||"",onChange:Je,isLoading:me,children:[(0,y.jsx)(c.Form.Dropdown.Item,{title:"No Template",value:"",icon:c.Icon.Document}),Y?.map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:m.name,value:m.id,icon:c.Icon.Document},m.id))]}),(0,y.jsx)(c.Form.Separator,{})]}):null,(0,y.jsx)(c.Form.TextField,{title:"Title",placeholder:"Issue title",...i==="title"?{autoFocus:!0}:{},...p.title}),(0,y.jsx)(c.Form.TextArea,{title:"Description",placeholder:"Add some details (supports Markdown, e.g. **bold**)",enableMarkdown:!0,...p.description}),(0,y.jsx)(c.Form.Dropdown,{title:"Status",storeValue:!0,...p.stateId,children:ht?G.map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:m.name,value:m.id,icon:H(m)},m.id)):null}),(0,y.jsx)(c.Form.Dropdown,{title:"Priority",storeValue:!0,...p.priority,children:g?e.priorities?.map(({priority:m,label:E})=>(0,y.jsx)(c.Form.Dropdown.Item,{title:E,value:String(m),icon:{source:ge[m]}},m)):null}),(0,y.jsxs)(c.Form.Dropdown,{title:"Assignee",storeValue:!0,...p.assigneeId,...x&&{onSearchTextChange:M,isLoading:R,throttle:!0},children:[(0,y.jsx)(c.Form.Dropdown.Item,{title:"Unassigned",value:"",icon:c.Icon.Person}),C?.map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:m.name,value:m.id,icon:X(m)},m.id))]}),(0,y.jsx)(c.Form.TagPicker,{title:"Labels",placeholder:"Add label",...p.labelIds,children:te?h.map(({id:m,name:E,color:we})=>(0,y.jsx)(c.Form.TagPicker.Item,{title:E,value:m,icon:{source:c.Icon.Dot,tintColor:we}},m)):null}),q?(0,y.jsxs)(c.Form.Dropdown,{title:"Estimate",...p.estimate,children:[(0,y.jsx)(c.Form.Dropdown.Item,{title:"No estimate",value:"",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}),q.map(({estimate:m,label:E})=>(0,y.jsx)(c.Form.Dropdown.Item,{title:E,value:String(m),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}},m))]}):null,(0,y.jsx)(c.Form.DatePicker,{title:"Due Date",type:c.Form.DatePicker.Type.Date,...p.dueDate}),ye||mt||Et?(0,y.jsx)(c.Form.Separator,{}):null,ye?(0,y.jsxs)(c.Form.Dropdown,{title:"Cycle",storeValue:!0,...p.cycleId,children:[(0,y.jsx)(c.Form.Dropdown.Item,{title:"No Cycle",value:"",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),Ce($).map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:m.title,value:m.id,icon:{source:m.icon}},m.id))]}):null,mt?(0,y.jsxs)(c.Form.Dropdown,{title:"Project",storeValue:!0,...p.projectId,children:[(0,y.jsx)(c.Form.Dropdown.Item,{title:"No Project",value:"",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}}}),ee.map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:`${m.name} (${m.status.name})`,value:m.id,icon:fe(m)},m.id))]}):null,pi?(0,y.jsxs)(c.Form.Dropdown,{title:"Milestone",storeValue:!0,...p.milestoneId,children:[(0,y.jsx)(c.Form.Dropdown.Item,{title:"No Milestone",value:"",icon:{source:"linear-icons/no-milestone.svg"}}),ve.map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:`${m.name} (${m.targetDate||"No Target Date"})`,value:m.id,icon:Ae(m)},m.id))]}):null,Et?(0,y.jsxs)(c.Form.Dropdown,{title:"Parent",...p.parentId,children:[(0,y.jsx)(c.Form.Dropdown.Item,{title:"No Issue",value:"",icon:{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),j.map(m=>(0,y.jsx)(c.Form.Dropdown.Item,{title:`${m.identifier} - ${m.title}`,value:m.id,icon:H(m.state)},m.id))]}):null,(0,y.jsx)(c.Form.Separator,{}),(0,y.jsx)(c.Form.FilePicker,{title:"Attachment",...p.attachments}),(0,y.jsx)(c.Form.TextArea,{title:"Links",placeholder:`https://a.com
https://b.com
New link(s) on separate line(s)`,...p.links})]})}var ne=require("@raycast/api"),xt=require("date-fns");var $e=require("react/jsx-runtime");function ei({issue:e,mutateList:t,mutateSubIssues:i,priorities:o,me:s}){let{primaryAction:a}=(0,ne.getPreferenceValues)(),l=[e.identifier,e.state.name,e.priorityLabel];e.assignee&&l.push(e.assignee.email,e.assignee.displayName);let n=new Date(e.updatedAt),r=e.dueDate?new Date(e.dueDate):null,d=e.estimate?{icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},text:wt({estimate:e.estimate,issueEstimationType:e.team.issueEstimationType})}:null,u=e.cycle?Me(e.cycle):null,A=e.project||null,M=e.labels.nodes.length>0,C=[{date:n,tooltip:`Updated: ${(0,xt.format)(n,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:r?St(r):void 0,text:r?(0,xt.format)(r,"MMM dd"):void 0,tooltip:r?`Due date: ${(0,xt.format)(r,"MM/dd/yyyy")}`:void 0},{icon:M?ne.Icon.Tag:void 0,text:M?String(e.labels.nodes.length):void 0,tooltip:M?e.labels.nodes.map(R=>R.name).join(", "):void 0},{icon:A?fe(A):void 0,tooltip:`Project: ${A?A.name:void 0}`},{icon:u?{source:u.icon}:void 0,text:u?String(u.number):void 0,tooltip:u?`Cycle: ${u.title}`:void 0},{icon:d?d.icon:void 0,text:d?d.text:void 0},{icon:H(e.state),tooltip:`Status: ${e.state.name}`},{icon:X(e.assignee),tooltip:e.assignee?`Assignee: ${e.assignee?.displayName} (${e.assignee?.email})`:"Unassigned"}],x=a==="openInLinear";return(0,$e.jsx)(ne.List.Item,{title:e.title,icon:{value:{source:ge[e.priority]},tooltip:`Priority: ${e.priorityLabel}`},subtitle:e.identifier,keywords:l,accessories:C,actions:(0,$e.jsxs)(ne.ActionPanel,{title:e.identifier,children:[x?(0,$e.jsx)(Ie,{title:"Open Issue",url:e.url}):null,(0,$e.jsx)(ne.Action.Push,{title:"Show Details",icon:ne.Icon.Sidebar,target:(0,$e.jsx)(Ke,{issue:e,mutateList:t,priorities:o,me:s})}),(0,$e.jsx)(rt,{issue:e,mutateList:t,mutateSubIssues:i,priorities:o,me:s,hideOpenInLinear:x})]})},e.id)}var De=require("react/jsx-runtime");function ti({issue:e,mutateList:t}){let{issues:i,isLoadingIssues:o,mutateList:s}=ke(d=>Ri(d),[e.id]),{priorities:a,isLoadingPriorities:l}=yt(),{me:n,isLoadingMe:r}=Ge();return(0,De.jsxs)(He.List,{isLoading:o||r||l||r,navigationTitle:`${e.identifier} \u2022 Sub-issues`,children:[(0,De.jsx)(He.List.EmptyView,{title:"No issues",description:"This issue doesn't have any sub-issues.",actions:(0,De.jsx)(He.ActionPanel,{children:(0,De.jsx)(He.Action.Push,{title:"Create Sub-Issue",target:(0,De.jsx)(Yt,{priorities:a,me:n,parentId:e.id,projectId:e.project?.id,cycleId:e.cycle?.id,teamId:e.team.id})})})}),i?.map(d=>(0,De.jsx)(ei,{issue:d,mutateList:t,mutateSubIssues:s,priorities:a,me:n},d.id))]})}var N=require("@raycast/api");function ys(e){let t=[`Work on Linear issue ${e.identifier}:`,""],i=po(e.branchName);if(i&&t.push(`Suggested branch name: ${i}`,""),t.push(`<issue identifier="${vt(e.identifier)}">`),t.push(`<title>${e.title}</title>`),t.push(...hs(e.description)),e.team?.name&&t.push(`<team name="${vt(e.team.name)}"/>`),e.labels?.nodes?.forEach(s=>{t.push(`<label>${s.name}</label>`)}),e.project?.name){let s=vt(e.project.name);t.push(e.project.description?`<project name="${s}">${e.project.description}</project>`:`<project name="${s}"/>`)}e.parent&&t.push(...Is("parent-issue",e.parent));let o=e.children?.nodes??[];return o.length>0&&(t.push("<sub-issues>"),o.forEach(s=>t.push(...Is("sub-issue",s))),t.push("</sub-issues>")),t.push("</issue>"),t.join(`
`)}function Is(e,t){return[`<${e} identifier="${vt(t.identifier)}">`,`<id>${t.id}</id>`,`<title>${t.title}</title>`,...hs(t.description),`</${e}>`]}function hs(e){return e?e.includes(`
`)?["<description>",e,"</description>"]:[`<description>${e}</description>`]:[]}function po(e){return e&&e.slice(e.lastIndexOf("/")+1)}function vt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var ae=require("react/jsx-runtime"),go={ISSUE_TITLE:"title",ISSUE_ID:"identifier",ISSUE_URL:"url",ISSUE_BRANCH_NAME:"branchName"};function fo(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Io(e){return e.replace(/\[/g,"\\[").replace(/\]/g,"\\]")}function yo(e){return{html:`<a href="${e.url}">${fo(e.title)}</a>`,text:`[${Io(e.title)}](${e.url})`}}function ii({issue:e}){let{issueCustomCopyAction:t}=(0,N.getPreferenceValues)();async function i(){let o=await(0,N.showToast)({style:N.Toast.Style.Animated,title:"Copying prompt"});try{await N.Clipboard.copy(ys(await $i(e.id))),o.style=N.Toast.Style.Success,o.title="Copied prompt to clipboard"}catch(s){o.style=N.Toast.Style.Failure,o.title="Failed copying prompt",o.message=U(s)}}return(0,ae.jsxs)(N.ActionPanel.Section,{children:[(0,ae.jsx)(N.Action.CopyToClipboard,{content:e.identifier,title:"Copy Issue ID",shortcut:{macOS:{modifiers:["cmd"],key:"."},Windows:{modifiers:["ctrl"],key:"."}}}),(0,ae.jsx)(N.Action.CopyToClipboard,{content:{html:`<a href="${e.url}" title="${e.title}">${e.identifier}: ${e.title}</a>`,text:e.url},title:"Copy Formatted Issue URL",shortcut:N.Keyboard.Shortcut.Common.CopyPath}),(0,ae.jsx)(N.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:"u"},Windows:{modifiers:["ctrl","shift"],key:"u"}}}),(0,ae.jsx)(N.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["cmd","shift"],key:"'"},Windows:{modifiers:["ctrl","shift"],key:"'"}}}),(0,ae.jsx)(N.Action.CopyToClipboard,{content:yo(e),title:"Copy Title as Link",shortcut:{macOS:{modifiers:["cmd","shift"],key:"t"},Windows:{modifiers:["ctrl","shift"],key:"t"}}}),(0,ae.jsx)(N.Action.CopyToClipboard,{content:e.branchName,title:"Copy Git Branch Name",shortcut:N.Keyboard.Shortcut.Common.CopyName}),t&&t!==""?(0,ae.jsx)(N.Action.CopyToClipboard,{content:t?.replace(/\{(.*?)\}/g,(o,s)=>{let a=e[go[s]];return a||o}),title:"Custom Copy",shortcut:{macOS:{modifiers:["cmd","opt"],key:"."},Windows:{modifiers:["ctrl","alt"],key:"."}}}):null,(0,ae.jsx)(N.Action,{icon:N.Icon.Clipboard,title:"Copy as Prompt",onAction:i,shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"p"},Windows:{modifiers:["ctrl","alt","shift"],key:"p"}}})]})}var le=require("@raycast/api"),ks=require("react");var ce=require("react/jsx-runtime");function si({issue:e,updateIssue:t}){let{linearClient:i}=P(),[o,s]=(0,ks.useState)(!1),{cycles:a,isLoadingCycles:l}=Ve(e.team.id,{execute:o}),n=e.cycle?Me(e.cycle):null,r=n?.isActive||!1,d=n?.isNext||!1;async function u(C){let x=e.cycle;t({animatedTitle:"Moving to cycle",payload:{cycleId:C?.id||null},optimisticUpdate(R){return{...R,cycle:C||void 0}},rollbackUpdate(R){return{...R,cycle:x}},successTitle:C?"Moved to cycle":"Removed from cycle",successMessage:C?.title?C.title:"",errorTitle:"Failed to move to cycle"})}async function A(){let{nodes:C}=await i.cycles({filter:{team:{id:{eq:e.team.id}}}}),x=Ce(C||[]),R=x.findIndex(k=>k.isActive),p=(R>-1?x[R]:null)?x[R+1]:null;if(p)return u(p)}async function M(){let{nodes:C}=await i.cycles({filter:{team:{id:{eq:e.team.id}}}}),R=Ce(C||[]).find(v=>v.isActive);if(R)return u(R)}return(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)(le.ActionPanel.Submenu,{title:"Move to Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},shortcut:le.Keyboard.Shortcut.Common.Copy,onOpen:()=>s(!0),children:[(0,ce.jsx)(le.Action,{title:"No Cycle",icon:{source:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}},onAction:()=>u(null)}),!a&&l?(0,ce.jsx)(le.Action,{title:"Loading\u2026"}):Ce(a||[]).map(C=>(0,ce.jsx)(le.Action,{autoFocus:C.id===n?.id,title:C.title,icon:{source:C.icon},onAction:()=>u(C)},C.id))]}),r?null:(0,ce.jsx)(le.Action,{title:"Move to Active Cycle",icon:{source:{light:"light/active-cycle.svg",dark:"dark/active-cycle.svg"}},shortcut:le.Keyboard.Shortcut.Common.Copy,onAction:()=>M()}),d?null:(0,ce.jsx)(le.Action,{title:"Move to Next Cycle",icon:{source:{light:"light/cycle.svg",dark:"dark/cycle.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"n"},Windows:{modifiers:["ctrl","shift"],key:"n"}},onAction:()=>A()})]})}var ue=require("@raycast/api"),bs=require("lodash"),Ps=require("react");var Pe=require("react/jsx-runtime");function oi({issue:e,updateIssue:t}){let[i,o]=(0,Ps.useState)(!1),{labels:s}=qe(e.team.id,{execute:i}),[,a]=(0,bs.partition)(s||[],r=>e.labels.nodes.map(d=>d.id).includes(r.id));async function l(r){let d=e.labels.nodes.map(u=>u.id);t({animatedTitle:"Adding label",payload:{labelIds:[...d,r.id]},optimisticUpdate(u){return{...u,labels:{...u.labels,nodes:[...u.labels.nodes,r]}}},rollbackUpdate(u){return{...u,labels:{...u.labels,nodes:u.labels.nodes.filter(A=>A.id!==r.id)}}},successTitle:"Added label",successMessage:`Label "${r.name}" added to ${e.identifier}`,errorTitle:"Failed to add label"})}async function n(r){let d=e.labels.nodes.map(u=>u.id);t({animatedTitle:"Remove label",payload:{labelIds:d.filter(u=>u!==r.id)},optimisticUpdate(u){return{...u,labels:{...u.labels,nodes:u.labels.nodes.filter(A=>A.id!==r.id)}}},rollbackUpdate(u){return{...u,labels:{...u.labels,nodes:[...u.labels.nodes,r]}}},successTitle:"Removed label",successMessage:`Label "${r.name}" removed from ${e.identifier}`,errorTitle:"Failed to remove label"})}return(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)(ue.ActionPanel.Submenu,{title:"Add Label",icon:ue.Icon.Tag,shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}},onOpen:()=>o(!0),children:a.map(r=>(0,Pe.jsx)(ue.Action,{title:r.name,icon:{source:ue.Icon.Dot,tintColor:r.color},onAction:()=>l(r)},r.id))}),e.labels.nodes.length>0?(0,Pe.jsx)(ue.ActionPanel.Submenu,{title:"Remove Label",icon:ue.Icon.Tag,shortcut:{macOS:{modifiers:["cmd","shift"],key:"l"},Windows:{modifiers:["ctrl","shift"],key:"l"}},children:e.labels.nodes.map(r=>(0,Pe.jsx)(ue.Action,{title:r.name,icon:{source:ue.Icon.Dot,tintColor:r.color},onAction:()=>n(r)},r.id))}):null]})}var xe=require("@raycast/api"),Ss=require("react");var nt=require("react/jsx-runtime");function ri({issue:e,updateIssue:t}){let[i,o]=(0,Ss.useState)(!1),{milestones:s,isLoadingMilestones:a}=We(e.project?.id,{execute:i});async function l(n){let r=e.projectMilestone;t({animatedTitle:"Setting milestone",payload:{projectMilestoneId:n?n.id:null},optimisticUpdate(d){return{...d,milestone:n||void 0}},rollbackUpdate(d){return{...d,milestone:r}},successTitle:n?"Set milestone":`Removed milestone from ${e.identifier}`,successMessage:n?`"${n.name}" added to ${e.identifier}`:"",errorTitle:"Failed to set milestone"})}return(0,nt.jsxs)(xe.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"linear-icons/milestone.svg",tintColor:xe.Color.PrimaryText},shortcut:{modifiers:["ctrl","shift"],key:"m"},onOpen:()=>o(!0),children:[(0,nt.jsx)(xe.Action,{title:"No Milestone",icon:{source:"linear-icons/no-milestone.svg"},onAction:()=>l(null)}),!s&&a?(0,nt.jsx)(xe.Action,{title:"Loading\u2026"}):(s||[]).map(n=>(0,nt.jsx)(xe.Action,{autoFocus:n.id===e.projectMilestone?.id,title:`${n.name}  (${n.targetDate||"No Target Date"})`,icon:Ae(n),onAction:()=>l(n)},n.id))]})}var at=require("@raycast/api"),ws=require("react");var Se=require("react/jsx-runtime");function ni({issue:e,updateIssue:t}){let[i,o]=(0,ws.useState)(!1),{issues:s,isLoadingIssues:a}=ke(ot,[],{execute:i}),l=e.parent,n=l?.id,r=!!n;async function d(u){t({animatedTitle:"Setting parent issue",payload:{parentId:u?u.id:null},optimisticUpdate(A){return{...A,parent:u||void 0}},rollbackUpdate(A){return{...A,parent:l}},successTitle:"Set parent issue",successMessage:u?`${u.identifier} set as parent issue`:`Removed parent issue from ${e.identifier}`,errorTitle:"Failed to set parent issue"})}return(0,Se.jsxs)(Se.Fragment,{children:[(0,Se.jsx)(at.ActionPanel.Submenu,{title:r?"Change Parent Issue":"Set Parent Issue",icon:{source:{light:"light/parent-issue.svg",dark:"dark/parent-issue.svg"}},shortcut:{modifiers:["ctrl","shift"],key:"i"},onOpen:()=>o(!0),children:!s&&a?(0,Se.jsx)(at.Action,{title:"Loading\u2026"}):(s||[]).map(u=>(0,Se.jsx)(at.Action,{autoFocus:u.id===n,title:`${u.identifier} - ${u.title}`,icon:H(u.state),onAction:()=>d(u)},u.id))}),r?(0,Se.jsx)(at.Action,{title:"Remove Parent Issue",icon:{source:{light:"light/parent-issue.svg",dark:"dark/parent-issue.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"k"},Windows:{modifiers:["ctrl","shift"],key:"k"}},onAction:()=>d(null)}):null]})}var lt=require("@raycast/api"),Cs=require("react");var ct=require("react/jsx-runtime");function ai({issue:e,updateIssue:t}){let[i,o]=(0,Cs.useState)(!1),{projects:s,isLoadingProjects:a}=Qe(e.team.id,{execute:i});async function l(n){let r=e.project;t({animatedTitle:"Setting project",payload:{projectId:n?n.id:null},optimisticUpdate(d){return{...d,project:n||void 0}},rollbackUpdate(d){return{...d,project:r}},successTitle:n?"Set project":`Removed project from ${e.identifier}`,successMessage:n?`"${n.name}" added to ${e.identifier}`:"",errorTitle:"Failed to set project"})}return(0,ct.jsxs)(lt.ActionPanel.Submenu,{title:"Set Project",icon:{source:{light:"light/project.svg",dark:"dark/project.svg"}},shortcut:{modifiers:["ctrl","shift"],key:"p"},onOpen:()=>o(!0),children:[(0,ct.jsx)(lt.Action,{title:"No Project",icon:{source:{light:"light/no-project.svg",dark:"dark/no-project.svg"}},onAction:()=>l(null)}),!s&&a?(0,ct.jsx)(lt.Action,{title:"Loading\u2026"}):(s||[]).map(n=>(0,ct.jsx)(lt.Action,{autoFocus:n.id===e.project?.id,title:`${n.name} (${n.status.name})`,icon:fe(n),onAction:()=>l(n)},n.id))]})}var Ze=require("@raycast/api"),As=require("react");var jt=require("react/jsx-runtime");function li({issue:e,updateIssue:t}){let[i,o]=(0,As.useState)(!1),{states:s,isLoadingStates:a}=he(e.team.id,{execute:i}),l=st(s||[]);async function n(r){let d=e.state;t({animatedTitle:"Setting status",payload:{stateId:r.id},optimisticUpdate(u){return{...u,state:r}},rollbackUpdate(u){return{...u,state:d}},successTitle:"Set status",successMessage:`${e.identifier} set to ${r.name}`,errorTitle:"Failed to set status"})}return(0,jt.jsx)(Ze.ActionPanel.Submenu,{icon:Ze.Icon.Circle,title:"Set Status",shortcut:{macOS:{modifiers:["cmd","shift"],key:"s"},Windows:{modifiers:["ctrl","shift"],key:"s"}},onOpen:()=>o(!0),children:l.length===0&&a?(0,jt.jsx)(Ze.Action,{title:"Loading\u2026"}):l.map(r=>(0,jt.jsx)(Ze.Action,{autoFocus:r.id===e.state.id,title:r.name,icon:H(r),onAction:()=>n(r)},r.id))})}var L=require("react/jsx-runtime");function rt({issue:e,mutateList:t,mutateSubIssues:i,mutateDetail:o,showAttachmentsAction:s,attachments:a,priorities:l,me:n,hideOpenInLinear:r}){let{pop:d}=(0,I.useNavigation)(),{linearClient:u}=P(),A=e.assignee?.id===n?.id,M=it({issueEstimationType:e.team.issueEstimationType,issueEstimationAllowZero:e.team.issueEstimationAllowZero,issueEstimationExtended:e.team.issueEstimationExtended});async function C({animatedTitle:h,payload:$,optimisticUpdate:j,rollbackUpdate:ee,successTitle:ve,successMessage:Xe,errorTitle:Je}){try{await(0,I.showToast)({style:I.Toast.Style.Animated,title:h});let J=u.updateIssue(e.id,$);await Promise.all([J,t?t(J,{optimisticUpdate(q){if(q)return q.map(G=>G.id===e.id?j(G):G)},rollbackOnError(q){if(q)return q.map(G=>G.id===e.id?ee(G):G)}}):Promise.resolve(),i?i(J,{optimisticUpdate(q){if(q)return q.map(G=>G.id===e.id?j(G):G)},rollbackOnError(q){if(q)return q.map(G=>G.id===e.id?ee(G):G)}}):Promise.resolve(),o?o(J,{optimisticUpdate(q){return j(q)},rollbackOnError(q){return ee(q)}}):Promise.resolve()]),await(0,I.showToast)({style:I.Toast.Style.Success,title:ve,message:Xe})}catch(J){await(0,I.showToast)({style:I.Toast.Style.Failure,title:Je,message:U(J)})}}async function x(){if(await(0,I.confirmAlert)({title:"Delete Issue",message:"Are you sure you want to delete the selected issue?",icon:{source:I.Icon.Trash,tintColor:I.Color.Red}}))try{await(0,I.showToast)({style:I.Toast.Style.Animated,title:"Deleting issue"});let h=u.deleteIssue(e.id);o&&d(),await Promise.all([h,t?t(h,{optimisticUpdate($){if($)return $.filter(j=>j.id!==e.id)}}):Promise.resolve(),i?i(h,{optimisticUpdate($){if($)return $.filter(j=>j.id!==e.id)}}):Promise.resolve()]),await(0,I.showToast)({style:I.Toast.Style.Success,title:"Issue deleted",message:`"${e.title}" is deleted`})}catch(h){await(0,I.showToast)({style:I.Toast.Style.Failure,title:"Failed to delete issue",message:U(h)})}}async function R(h){let $=e.priority;C({animatedTitle:"Setting priority",payload:{priority:h.priority},optimisticUpdate(j){return{...j,priority:h.priority}},rollbackUpdate(j){return{...j,priority:$}},successTitle:"Set priority",successMessage:`${e.identifier} priority set to ${h.label}`,errorTitle:"Failed to set priority"})}async function v(h){let $=e.assignee;C({animatedTitle:"Setting assignee",payload:{assigneeId:h.id},optimisticUpdate(j){return{...j,assignee:h}},rollbackUpdate(j){return{...j,assignee:$}},successTitle:"Set assignee",successMessage:`${e.identifier} assigned to ${h.displayName}`,errorTitle:"Failed to set assignee"})}async function p(h){let $=e.assignee;C({animatedTitle:"Setting assignee",payload:{assigneeId:h?h.id:null},optimisticUpdate(j){return{...j,assignee:h||void 0}},rollbackUpdate(j){return{...j,assignee:$}},successTitle:"Set assignee",successMessage:`${e.identifier} ${h?"assigned to":"un-assigned from"} me`,errorTitle:"Failed to set assignee"})}async function k({estimate:h,label:$}){let j=e.estimate;C({animatedTitle:"Setting estimate",payload:{estimate:h},optimisticUpdate(ee){return{...ee,estimate:h}},rollbackUpdate(ee){return{...ee,estimate:j}},successTitle:"Set estimate",successMessage:`${e.identifier} estimate set to ${$}`,errorTitle:"Failed to set estimate"})}async function b(h){C({animatedTitle:h?"Setting due date":"Removing due date",payload:{dueDate:h},optimisticUpdate($){return{...$,dueDate:h}},rollbackUpdate($){return{...$,dueDate:$.dueDate}},successTitle:h?"Set due date":"Removed due date",successMessage:h?`${e.identifier} due date set to ${(0,ci.format)(h,"MM/dd/yyyy")}`:"",errorTitle:"Failed to set due date"})}async function F(h){if(!h){await(0,I.showToast)({style:I.Toast.Style.Failure,title:"Failed setting reminder"});return}try{await(0,I.showToast)({style:I.Toast.Style.Animated,title:"Setting reminder"}),await u.issueReminder(e.id,h),o&&d(),await(0,I.showToast)({style:I.Toast.Style.Success,title:"Reminder set",message:`${e.identifier} reminder set to ${(0,ci.format)(h,"MM/dd/yyyy")}`})}catch($){await(0,I.showToast)({style:I.Toast.Style.Failure,title:"Failed to set reminder",message:U($)})}}function de(){t&&t(),i&&i(),o&&o()}let[ie,K]=(0,Ls.useState)(""),{users:Y,supportsUserTypeahead:me,isLoadingUsers:se}=Ne(ie);return(0,L.jsxs)(L.Fragment,{children:[r?null:(0,L.jsx)(Ie,{title:"Open Issue",url:e.url}),(0,L.jsxs)(I.ActionPanel.Section,{children:[(0,L.jsx)(I.Action.Push,{title:"Edit Issue",icon:I.Icon.Pencil,shortcut:I.Keyboard.Shortcut.Common.Edit,target:(0,L.jsx)(Qt,{priorities:l,me:n,issue:e,mutateList:t,mutateSubIssues:i})}),(0,L.jsx)(li,{issue:e,updateIssue:C}),l&&l.length>0?(0,L.jsx)(I.ActionPanel.Submenu,{icon:I.Icon.LevelMeter,title:"Set Priority",shortcut:{macOS:{modifiers:["cmd","opt"],key:"p"},Windows:{modifiers:["ctrl","alt"],key:"p"}},children:l.map(h=>(0,L.jsx)(I.Action,{autoFocus:h.priority===e.priority,title:h.label,icon:{source:ge[h.priority]},onAction:()=>R(h)},h.priority))}):null,(0,L.jsx)(I.ActionPanel.Submenu,{icon:I.Icon.AddPerson,title:"Assign to",shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},...me&&{onSearchTextChange:K,isLoading:se,throttle:!0},children:Y?.map(h=>(0,L.jsx)(I.Action,{autoFocus:h.id===e.assignee?.id,title:`${h.displayName} (${h.email})`,icon:X(h),onAction:()=>v(h)},h.id))}),n?(0,L.jsx)(I.Action,{title:A?"Un-Assign from Me":"Assign to Me",icon:X(n),shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>p(A?null:n)}):null,M?(0,L.jsx)(I.ActionPanel.Submenu,{title:"Set Estimate",icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}},shortcut:{macOS:{modifiers:["cmd","shift"],key:"e"},Windows:{modifiers:["ctrl","shift"],key:"e"}},children:M.map(({estimate:h,label:$})=>(0,L.jsx)(I.Action,{autoFocus:h===e.estimate,title:$,onAction:()=>k({estimate:h,label:$})},h))}):null,(0,L.jsx)(I.Action.PickDate,{title:"Set Due Date",shortcut:{macOS:{modifiers:["opt","shift"],key:"d"},Windows:{modifiers:["alt","shift"],key:"d"}},onChange:b}),(0,L.jsx)(I.Action.PickDate,{title:"Set Reminder",shortcut:{macOS:{modifiers:["cmd","shift"],key:"h"},Windows:{modifiers:["ctrl","shift"],key:"h"}},onChange:F}),(0,L.jsx)(oi,{issue:e,updateIssue:C}),(0,L.jsx)(si,{issue:e,updateIssue:C}),(0,L.jsx)(ai,{issue:e,updateIssue:C}),(0,L.jsx)(ri,{issue:e,updateIssue:C}),(0,L.jsx)(ni,{issue:e,updateIssue:C}),(0,L.jsx)(I.Action,{title:"Delete Issue",shortcut:I.Keyboard.Shortcut.Common.Remove,icon:I.Icon.Trash,style:I.Action.Style.Destructive,onAction:()=>x()})]}),(0,L.jsxs)(I.ActionPanel.Section,{children:[(0,L.jsx)(I.Action.Push,{title:"Show Sub-Issues",icon:I.Icon.List,target:(0,L.jsx)(ti,{issue:e,mutateList:t}),shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}}}),(0,L.jsx)(I.Action.Push,{title:"Break Issues into Sub-Issues",icon:I.Icon.Stars,target:(0,L.jsx)(Wt,{issue:e}),shortcut:{macOS:{modifiers:["opt","shift"],key:"m"},Windows:{modifiers:["alt","shift"],key:"m"}}}),s?(0,L.jsx)(I.Action.Push,{title:"Show Issue Links",icon:I.Icon.Link,target:(0,L.jsx)(zt,{attachments:a??[],issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"l"},Windows:{modifiers:["ctrl","alt","shift"],key:"l"}}}):null,(0,L.jsx)(I.Action.Push,{title:"Add Attachments and Links",icon:I.Icon.NewDocument,target:(0,L.jsx)(Dt,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"a"},Windows:{modifiers:["ctrl","alt","shift"],key:"a"}}}),(0,L.jsx)(I.Action.Push,{title:"Add Comment",icon:I.Icon.Plus,target:(0,L.jsx)(ze,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"n"},Windows:{modifiers:["ctrl","alt","shift"],key:"n"}}}),(0,L.jsx)(I.Action.Push,{title:"Show Comments",icon:I.Icon.Bubble,target:(0,L.jsx)(Zt,{issue:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"c"},Windows:{modifiers:["ctrl","alt","shift"],key:"c"}}})]}),(0,L.jsx)(ii,{issue:e}),(0,L.jsx)(I.ActionPanel.Section,{children:(0,L.jsx)(I.Action,{title:"Refresh",icon:I.Icon.ArrowClockwise,shortcut:I.Keyboard.Shortcut.Common.Refresh,onAction:()=>de()})})]})}var V=require("react/jsx-runtime");function Ke({issue:e,mutateList:t,priorities:i,me:o}){let{issue:s,isLoadingIssue:a,mutateDetail:l}=Fe(e),n=`# ${s?.title}`;s?.description&&(n+=`

${s.description}`);let r=s?.cycle?Me(s.cycle):null,d=s.relations?s.relations.nodes.filter(M=>M.type=="related"):null,u=s.relations?s.relations.nodes.filter(M=>M.type=="duplicate"):null,A=s.attachments?.nodes.length??0;return(0,V.jsx)(O.Detail,{markdown:n,isLoading:a,...s?{metadata:(0,V.jsxs)(O.Detail.Metadata,{children:[(0,V.jsx)(O.Detail.Metadata.Label,{title:"Status",text:s.state.name,icon:H(s.state)}),(0,V.jsx)(O.Detail.Metadata.Label,{title:"Priority",text:s.priorityLabel,icon:{source:ge[s.priority]}}),(0,V.jsx)(O.Detail.Metadata.Label,{title:"Assignee",text:s.assignee?s.assignee.displayName:"Unassigned",icon:X(s.assignee)}),s.team.issueEstimationType!=="notUsed"?(0,V.jsx)(O.Detail.Metadata.Label,{title:"Estimate",text:wt({estimate:s.estimate,issueEstimationType:s.team.issueEstimationType}),icon:{source:{light:"light/estimate.svg",dark:"dark/estimate.svg"}}}):null,s.labels.nodes.length>0?(0,V.jsx)(O.Detail.Metadata.TagList,{title:"Labels",children:s.labels.nodes.map(({id:M,name:C,color:x})=>(0,V.jsx)(O.Detail.Metadata.TagList.Item,{text:C,color:x},M))}):(0,V.jsx)(O.Detail.Metadata.Label,{title:"Labels",text:"No Labels"}),s.dueDate?(0,V.jsx)(O.Detail.Metadata.Label,{title:"Due Date",text:(0,Ts.format)(new Date(s.dueDate),"MM/dd/yyyy"),icon:St(new Date(s.dueDate))}):null,A>0?(0,V.jsx)(O.Detail.Metadata.Label,{title:"Links",text:`${A>1?`${A} links`:"1 link"}`,icon:O.Icon.Link}):null,(0,V.jsx)(O.Detail.Metadata.Separator,{}),(0,V.jsx)(O.Detail.Metadata.Label,{title:"Cycle",text:r?r.title:"No Cycle",icon:{source:r?r.icon:{light:"light/no-cycle.svg",dark:"dark/no-cycle.svg"}}}),(0,V.jsx)(O.Detail.Metadata.Label,{title:"Project",text:s.project?s.project.name:"No Project",icon:fe(s.project)}),(0,V.jsx)(O.Detail.Metadata.Label,{title:"Milestone",text:s.projectMilestone?s.projectMilestone.name:"No Milestone",icon:Ae(s.projectMilestone)}),(0,V.jsx)(O.Detail.Metadata.Label,{title:"Parent Issue",text:s.parent?s.parent.title:"No Issue",icon:s.parent?H(s.parent.state):{source:{light:"light/backlog.svg",dark:"dark/backlog.svg"}}}),d&&d.length>0?(0,V.jsx)(O.Detail.Metadata.TagList,{title:"Related",children:d.map(({id:M,relatedIssue:C})=>(0,V.jsx)(O.Detail.Metadata.TagList.Item,{text:C.identifier},M))}):null,u&&u.length>0?(0,V.jsx)(O.Detail.Metadata.TagList,{title:"Duplicates",children:u.map(({id:M,relatedIssue:C})=>(0,V.jsx)(O.Detail.Metadata.TagList.Item,{text:C.identifier},M))}):null]}),actions:(0,V.jsx)(O.ActionPanel,{children:(0,V.jsx)(rt,{issue:s,mutateList:t,mutateDetail:l,priorities:i,showAttachmentsAction:A>0,attachments:s.attachments?.nodes??[],me:o})})}:{}})}var dt=require("@raycast/api"),Rs=require("@raycast/utils"),Ut=et(require("react"));var ut=require("react/jsx-runtime");function ho({children:e}){return(0,Ut.useEffect)(()=>{ns()},[]),e}var ui=class extends Ut.default.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}render(){let{error:t}=this.state;if(!t)return this.props.children;if(!(t.message.includes("invalid_grant")||t.message.includes("Error while fetching tokens")||t.message.includes("Could not initialize OAuth")))throw t;return(0,ut.jsx)(dt.Detail,{markdown:`# Sign In Failed

Failed to authenticate with Linear:
\`\`\`
${t.message}
\`\`\`

This can happen when the network is unreliable or the authorization code has expired. Please try signing in again.`,actions:(0,ut.jsx)(dt.ActionPanel,{children:(0,ut.jsx)(dt.Action,{title:"Sign in Again",onAction:async()=>{await Ot.client.removeTokens(),this.setState({error:null})}})})})}},ko=(0,Rs.withAccessToken)(Ot)(ho);function di({children:e}){return(0,ut.jsx)(ui,{children:(0,ut.jsx)(ko,{children:e})})}var Mt=require("@raycast/api");function $s(e){return e?{source:e.name==="GitHub"?"bots/github.svg":e.name==="GitLab"?"bots/gitlab.svg":"linear-app-icon.png",mask:Mt.Image.Mask.Circle}:Mt.Icon.Person}var _=require("@raycast/api"),Ds=et(require("node-emoji"));function xs(e){let t=e.type;return e.reactionEmoji&&t.includes("Reaction")?Ds.get(e.reactionEmoji)??_.Icon.Emoji:(t==="issueStatusChanged"||t==="issueStatusChangedAll")&&e.issue?H(e.issue.state):t.includes("Mention")?_.Icon.AtSymbol:t.includes("Comment")&&!t.includes("Reaction")?_.Icon.Bubble:t.includes("ThreadResolved")?_.Icon.CheckCircle:t.includes("Reminder")?_.Icon.Clock:t.includes("Assigned")?_.Icon.AddPerson:t.includes("Unassigned")?_.Icon.RemovePerson:t.includes("Created")||t.includes("AddedToView")?_.Icon.Plus:t.includes("Sla")?_.Icon.Warning:{issueAddedToTriage:{source:{light:"light/triage.svg",dark:"dark/triage.svg"}},triageResponsibilityIssueAddedToTriage:{source:{light:"light/triage.svg",dark:"dark/triage.svg"}},issuePriorityUrgent:{source:{light:"light/priority-urgent.svg",dark:"dark/priority-urgent.svg"}},issueBlocking:_.Icon.ExclamationMark,issueUnblocked:_.Icon.Minus,issueMovedToProject:_.Icon.ArrowRight,issueDue:_.Icon.Calendar,issueSubscribed:_.Icon.Bell,oauthClientApprovalCreated:_.Icon.Download,projectUpdatePrompt:_.Icon.Heartbeat,system:_.Icon.SpeechBubble}[t]??_.Icon.Bell}function vs(e){if(e.url)return e.url;if(e.comment?.url)return e.comment.url;if(e.projectUpdate?.url)return e.projectUpdate.url;if(e.project?.url)return e.project.url;if(e.issue?.url)return e.issue.url}var Ms=require("@raycast/utils"),Es=require("lodash");async function js(){let{graphQLClient:e}=P(),{data:t}=await e.rawRequest(`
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
                ${Ee}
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
    `);return{notifications:t?.notifications.nodes,urlKey:t?.organization.urlKey}}async function Us(){let{graphQLClient:e}=P(),t=[],i,o=null;do{let a=(await e.rawRequest(`query UnreadInbox($after: String) {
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
      }`,{after:o})).data;if(!a)throw new Error("Failed to load inbox notifications.");t.push(...a.inboxNotifications.nodes),i=a.organization.urlKey;let{hasNextPage:l,endCursor:n}=a.inboxNotifications.pageInfo;if(l&&(!n||n===o))throw new Error("Failed to load the next page of inbox notifications.");o=l?n:null}while(o);return{notifications:t,urlKey:i}}function bo(e){return e?Us():js()}function mi(e=!1){let{data:t,error:i,isLoading:o,mutate:s}=(0,Ms.useCachedPromise)(bo,[e]),{notifications:a,urlKey:l}=t||{},n=new Date,[r,d]=e?[[],a??[]]:(0,Es.chain)(a).filter(u=>!u.snoozedUntilAt||u.snoozedUntilAt<n).partition(u=>!!u.readAt).value();return{urlKey:l,readNotifications:r,unreadNotifications:d,notificationsError:i,isLoadingNotifications:!t&&!i||o,mutateNotifications:s}}var B=require("react/jsx-runtime");function Po(){let{urlKey:e,readNotifications:t,unreadNotifications:i,notificationsError:o,isLoadingNotifications:s,mutateNotifications:a}=mi(),{priorities:l,isLoadingPriorities:n}=yt(),{me:r,isLoadingMe:d}=Ge(),u=`https://linear.app/${e}/inbox`;o&&(0,f.showToast)({style:f.Toast.Style.Failure,title:"Failed to fetch latest notifications",message:U(o)});let A=[{title:"Unread",notifications:i},{title:"Read",notifications:t}];async function M(v){try{await(0,f.showToast)({style:f.Toast.Style.Animated,title:"Marking as read"}),await a(bt({id:v.id,readAt:new Date}),{optimisticUpdate(p){return p&&{...p,notifications:p?.notifications?.map(k=>k.id===v.id?{...k,readAt:new Date}:k)}},rollbackOnError(p){return p&&{...p,notifications:p?.notifications?.map(k=>k.id===v.id?{...k,readAt:v.readAt}:k)}},shouldRevalidateAfter:!0}),await(0,f.showToast)({style:f.Toast.Style.Success,title:"Marked as read"}),await(0,f.launchCommand)({name:"unread-notifications",type:f.LaunchType.Background})}catch(p){(0,f.showToast)({style:f.Toast.Style.Failure,title:"Failed to mark notification as read",message:U(p)})}}async function C(v){try{await(0,f.showToast)({style:f.Toast.Style.Animated,title:"Marking as unread"}),await a(bt({id:v.id,readAt:null}),{optimisticUpdate(p){return p&&{...p,notifications:p?.notifications?.map(k=>k.id===v.id?{...k,readAt:void 0}:k)}},rollbackOnError(p){return p&&{...p,notifications:p?.notifications?.map(k=>k.id===v.id?{...k,readAt:v.readAt}:k)}},shouldRevalidateAfter:!0}),await(0,f.showToast)({style:f.Toast.Style.Success,title:"Marked as unread"}),await(0,f.launchCommand)({name:"unread-notifications",type:f.LaunchType.Background})}catch(p){(0,f.showToast)({style:f.Toast.Style.Failure,title:"Failed to mark notification as unread",message:U(p)})}}async function x(v){try{await(0,f.showToast)({style:f.Toast.Style.Animated,title:"Deleting notification"}),await a(hi(v.id),{optimisticUpdate(p){return p&&{...p,notifications:p?.notifications?.filter(k=>k.id!==v.id)}},rollbackOnError(p){return p&&{...p,notifications:p?.notifications?.concat([v])}}}),await(0,f.showToast)({style:f.Toast.Style.Success,title:"Deleted notification"})}catch(p){(0,f.showToast)({style:f.Toast.Style.Failure,title:"Failed to delete notification",message:U(p)})}}async function R(){if(i.length===0){await(0,f.showToast)({style:f.Toast.Style.Success,title:"No unread notifications"});return}try{await(0,f.showToast)({style:f.Toast.Style.Animated,title:`Marking ${i.length} notification${i.length===1?"":"s"} as read`});let v=new Date;await a(Promise.all(i.map(p=>bt({id:p.id,readAt:v}))),{optimisticUpdate(p){return p&&{...p,notifications:p?.notifications?.map(k=>k.readAt?k:{...k,readAt:v})}},rollbackOnError(p){return p&&{...p,notifications:p?.notifications?.map(k=>{let b=i.find(F=>F.id===k.id);return b?{...k,readAt:b.readAt}:k})}},shouldRevalidateAfter:!0}),await(0,f.showToast)({style:f.Toast.Style.Success,title:"Marked all as read"}),await(0,f.launchCommand)({name:"unread-notifications",type:f.LaunchType.Background})}catch(v){(0,f.showToast)({style:f.Toast.Style.Failure,title:"Failed to mark all as read",message:U(v)})}}return(0,B.jsxs)(f.List,{isLoading:s||n||d,children:[(0,B.jsx)(f.List.EmptyView,{title:"Inbox",description:"You don't have any notifications."}),A.map(({title:v,notifications:p})=>{let k=p.length===1?"1 notification":`${p.length} notifications`;return(0,B.jsx)(f.List.Section,{title:v,subtitle:k,children:p.map(b=>{let F=new Date(b.createdAt),ie=[(b.actor?b.actor.displayName:b.botActor?b.botActor.name:"Linear")||"Linear"];b.issue&&(ie.push(...b.issue.identifier.split("-")),ie.push(b.issue.title));let K=vs(b),Y=(h,$)=>{let j=h.length>$?"\u2026":"";return h.substring(0,$).trim()+j},me=Y(b.title,60),se=Y(b.subtitle,80);return(0,B.jsx)(f.List.Item,{title:me,subtitle:se,keywords:ie,icon:b.actor?X(b.actor):b.botActor?$s(b.botActor):"linear-app-icon.png",accessories:[{date:F,tooltip:`${(0,Fs.format)(F,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:xs(b)}],actions:(0,B.jsxs)(f.ActionPanel,{children:[b.readAt?(0,B.jsx)(f.Action,{title:"Mark as Unread",icon:f.Icon.Dot,onAction:()=>C(b),shortcut:{macOS:{modifiers:["cmd"],key:"u"},Windows:{modifiers:["ctrl"],key:"u"}}}):(0,B.jsx)(f.Action,{title:"Mark as Read",icon:f.Icon.Checkmark,onAction:()=>M(b),shortcut:{macOS:{modifiers:["cmd"],key:"u"},Windows:{modifiers:["ctrl"],key:"u"}}}),i.length>0?(0,B.jsx)(f.Action,{title:"Mark All as Read",icon:f.Icon.CheckCircle,shortcut:{macOS:{modifiers:["cmd","shift"],key:"u"},Windows:{modifiers:["ctrl","shift"],key:"u"}},onAction:R}):null,K?(0,B.jsx)(Ie,{url:K}):null,(0,B.jsxs)(f.ActionPanel.Section,{children:[b.issue?(0,B.jsx)(f.Action.Push,{title:"Open Issue in Raycast",target:(0,B.jsx)(Ke,{issue:b.issue,priorities:l,me:r}),icon:f.Icon.RaycastLogoNeg,shortcut:f.Keyboard.Shortcut.Common.OpenWith}):null,e?(0,B.jsx)(Ie,{title:"Open Inbox",url:u,shortcut:f.Keyboard.Shortcut.Common.Open}):null,(0,B.jsx)(f.Action,{title:"Delete Notification",icon:f.Icon.Trash,style:f.Action.Style.Destructive,shortcut:f.Keyboard.Shortcut.Common.Remove,onAction:()=>x(b)})]}),K?(0,B.jsx)(f.ActionPanel.Section,{children:(0,B.jsx)(f.Action.CopyToClipboard,{icon:f.Icon.Clipboard,content:K,title:"Copy URL",shortcut:f.Keyboard.Shortcut.Common.CopyPath})}):null,(0,B.jsx)(f.ActionPanel.Section,{children:(0,B.jsx)(f.Action,{title:"Refresh",icon:f.Icon.ArrowClockwise,shortcut:f.Keyboard.Shortcut.Common.Refresh,onAction:()=>a()})})]})},b.id)})},v)})]})}function Ns(){return(0,B.jsx)(di,{children:(0,B.jsx)(Po,{})})}
