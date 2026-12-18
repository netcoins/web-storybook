import{j as e}from"./jsx-runtime-BxwPOpSH.js";import{C as d,E as p}from"./index-C-NSNC2w.js";import{I as N}from"./index-BXNyE7oE.js";import{a as D}from"./dateFormating-Bv9Z_q_n.js";import"./iframe-DgTvBcVe.js";import{u as O}from"./useTranslation-WYxgrvQw.js";import{T as b}from"./index-DZhvi2xk.js";import{B as q}from"./index-Gedu3HAU.js";import{F as z}from"./flex-DWN7P-LG.js";import{b as W,c as o,T as n,a as r}from"./table-BQOpHoHw.js";import"./index-DUbQq-ge.js";import"./create-recipe-context-tH46JwfB.js";import"./factory-BYW7bb9O.js";import"./index-DPH1JPRp.js";import"./button-BI3BqqhQ.js";import"./attr-DhmmAXiK.js";import"./spinner-CjdqzGzL.js";import"./icon-uvWRSh9u.js";import"./index-BlKO23dQ.js";import"./iconBase-Camf5hdQ.js";import"./portal-U9EGNamw.js";import"./index-DzMh4kgF.js";import"./index-DksNZ59n.js";import"./index-MptJ1gCZ.js";import"./use-environment-context-Ce9n8O8d.js";import"./create-context-BjALa8lX.js";import"./menu-D0ImaSGs.js";import"./create-slot-recipe-context-D7h7pEpv.js";import"./icons-CqH7KbyH.js";import"./create-split-props-1H4FxmAF.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-BR2pMImU.js";import"./index-BLVBAjsL.js";import"./index-EjKzCp7j.js";import"./use-event-e5uGujqq.js";import"./index-C3A7Sy7F.js";import"./index-pW82Y0Cx.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";import"./use-locale-context-Ca1qzHYP.js";import"./factory-z98hVOax.js";import"./format-LHfoeLyV.js";import"./context-D18Sjqmz.js";try{let s=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},l=new s.Error().stack;l&&(s._sentryDebugIds=s._sentryDebugIds||{},s._sentryDebugIds[l]="f88baa6c-3545-42db-8489-672872c13457",s._sentryDebugIdIdentifier="sentry-dbid-f88baa6c-3545-42db-8489-672872c13457")}catch{}function a({apiKey:s,onViewPermissionsClick:l,onManageIpAddressesClick:M,onRevokeClick:L}){const{t}=O("apiKeys"),{id:V,name:P,expires_at:w,status:i}=s,S=i==="Active";return e.jsxs(W,{h:"73px",w:"full",borderBottomWidth:1,borderBottomColor:"grey.light.10","data-testid":"api-key-row","data-sentry-element":"Table.Row","data-sentry-component":"ApiKeyRow","data-sentry-source-file":"index.tsx",children:[e.jsx(o,{px:2,verticalAlign:"middle","data-sentry-element":"Table.Cell","data-sentry-source-file":"index.tsx",children:e.jsx(b,{textStyle:"ManropeSemiboldBodySmall",wordBreak:"break-word","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:P})}),e.jsx(o,{px:2,verticalAlign:"middle","data-sentry-element":"Table.Cell","data-sentry-source-file":"index.tsx",children:e.jsx(b,{textStyle:"ManropeSemiboldBodySmall",wordBreak:"break-all","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:V})}),e.jsxs(o,{px:2,verticalAlign:"middle","data-sentry-element":"Table.Cell","data-sentry-source-file":"index.tsx",children:[e.jsx(b,{textStyle:"ManropeSemiboldBodySmall",whiteSpace:"nowrap","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:w?D(new Date(w)):t("noExpiry")}),e.jsx(q,{display:{base:"flex",sm:"none"},mt:{base:1,sm:0},"data-sentry-element":"Box","data-sentry-source-file":"index.tsx",children:i==="Revoked"?e.jsx(d,{text:t("revoked"),variant:p.RED,size:"sm"}):i==="Expired"&&e.jsx(d,{text:t("expired"),variant:p.YELLOW,size:"sm"})})]}),e.jsx(o,{display:{base:"none",sm:"table-cell"},px:2,verticalAlign:"middle","data-sentry-element":"Table.Cell","data-sentry-source-file":"index.tsx",children:i==="Revoked"?e.jsx(d,{text:t("revoked"),variant:p.RED,size:"sm"}):i==="Expired"&&e.jsx(d,{text:t("expired"),variant:p.YELLOW,size:"sm"})}),e.jsx(o,{px:2,verticalAlign:"middle","data-sentry-element":"Table.Cell","data-sentry-source-file":"index.tsx",children:S&&e.jsx(z,{justify:"flex-end",children:e.jsx(N,{items:[{text:t("viewPermissions"),onClick:()=>l(s)},{text:t("manageIpAddresses"),onClick:()=>M(s)},{text:t("revokeDrawer.title"),onClick:()=>L(s)}]})})})]})}try{apiKeyRow.displayName="apiKeyRow",apiKeyRow.__docgenInfo={description:"",displayName:"apiKeyRow",props:{apiKey:{defaultValue:null,description:"",name:"apiKey",required:!0,type:{name:"ApiKey"}},onViewPermissionsClick:{defaultValue:null,description:"",name:"onViewPermissionsClick",required:!0,type:{name:"(_: ApiKey) => void"}},onManageIpAddressesClick:{defaultValue:null,description:"",name:"onManageIpAddressesClick",required:!0,type:{name:"(_: ApiKey) => void"}},onRevokeClick:{defaultValue:null,description:"",name:"onRevokeClick",required:!0,type:{name:"(_: ApiKey) => void"}}}}}catch{}const Le={component:a},c=()=>e.jsx(n,{css:{borderCollapse:"collapse",tableLayout:"fixed"},w:"100%","data-sentry-element":"Table.Root","data-sentry-component":"Active","data-sentry-source-file":"index.stories.tsx",children:e.jsx(r,{w:"full","data-sentry-element":"Table.Body","data-sentry-source-file":"index.stories.tsx",children:e.jsx(a,{apiKey:{id:"4ng6gREj",name:"Label Name",status:"Active",expires_at:"2026-11-12",ip_allowlist:[]},onViewPermissionsClick:()=>{},onManageIpAddressesClick:()=>{},onRevokeClick:()=>{},"data-sentry-element":"ApiKeyRow","data-sentry-source-file":"index.stories.tsx"})})}),m=()=>e.jsx(n,{css:{borderCollapse:"collapse",tableLayout:"fixed"},w:"100%","data-sentry-element":"Table.Root","data-sentry-component":"NoExpiry","data-sentry-source-file":"index.stories.tsx",children:e.jsx(r,{w:"full","data-sentry-element":"Table.Body","data-sentry-source-file":"index.stories.tsx",children:e.jsx(a,{apiKey:{id:"4ng6gREj",name:"Label Name",status:"Active",expires_at:null,ip_allowlist:[]},onViewPermissionsClick:()=>{},onManageIpAddressesClick:()=>{},onRevokeClick:()=>{},"data-sentry-element":"ApiKeyRow","data-sentry-source-file":"index.stories.tsx"})})}),y=()=>e.jsx(n,{css:{borderCollapse:"collapse",tableLayout:"fixed"},w:"100%","data-sentry-element":"Table.Root","data-sentry-component":"Revoked","data-sentry-source-file":"index.stories.tsx",children:e.jsx(r,{w:"full","data-sentry-element":"Table.Body","data-sentry-source-file":"index.stories.tsx",children:e.jsx(a,{apiKey:{id:"4ng6gREj",name:"Label Name",status:"Revoked",expires_at:null,ip_allowlist:[]},onViewPermissionsClick:()=>{},onManageIpAddressesClick:()=>{},onRevokeClick:()=>{},"data-sentry-element":"ApiKeyRow","data-sentry-source-file":"index.stories.tsx"})})}),x=()=>e.jsx(n,{css:{borderCollapse:"collapse",tableLayout:"fixed"},w:"100%","data-sentry-element":"Table.Root","data-sentry-component":"Expired","data-sentry-source-file":"index.stories.tsx",children:e.jsx(r,{w:"full","data-sentry-element":"Table.Body","data-sentry-source-file":"index.stories.tsx",children:e.jsx(a,{apiKey:{id:"789ghi",name:"Old Key",status:"Expired",expires_at:"2025-01-30",ip_allowlist:[]},onViewPermissionsClick:()=>{},onManageIpAddressesClick:()=>{},onRevokeClick:()=>{},"data-sentry-element":"ApiKeyRow","data-sentry-source-file":"index.stories.tsx"})})}),u=()=>e.jsx(n,{css:{borderCollapse:"collapse",tableLayout:"fixed"},w:"100%","data-sentry-element":"Table.Root","data-sentry-component":"MultipleRows","data-sentry-source-file":"index.stories.tsx",children:e.jsxs(r,{w:"full","data-sentry-element":"Table.Body","data-sentry-source-file":"index.stories.tsx",children:[e.jsx(a,{apiKey:{id:"4ng6gREj",name:"Label Name",status:"Active",expires_at:"2026-11-12",ip_allowlist:[]},onViewPermissionsClick:()=>{},onManageIpAddressesClick:()=>{},onRevokeClick:()=>{},"data-sentry-element":"ApiKeyRow","data-sentry-source-file":"index.stories.tsx"}),e.jsx(a,{apiKey:{id:"456def",name:"Trading Bot",status:"Expired",expires_at:"2025-01-30",ip_allowlist:[]},onViewPermissionsClick:()=>{},onManageIpAddressesClick:()=>{},onRevokeClick:()=>{},"data-sentry-element":"ApiKeyRow","data-sentry-source-file":"index.stories.tsx"}),e.jsx(a,{apiKey:{id:"789ghi",name:"Old Key",status:"Revoked",expires_at:null,ip_allowlist:[]},onViewPermissionsClick:()=>{},onManageIpAddressesClick:()=>{},onRevokeClick:()=>{},"data-sentry-element":"ApiKeyRow","data-sentry-source-file":"index.stories.tsx"})]})});var k,f,R;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`() => <Table.Root css={{
  borderCollapse: "collapse",
  tableLayout: "fixed"
}} w="100%">
        <Table.Body w="full">
            <ApiKeyRow apiKey={{
      id: "4ng6gREj",
      name: "Label Name",
      status: "Active",
      expires_at: "2026-11-12",
      ip_allowlist: []
    }} onViewPermissionsClick={() => {}} onManageIpAddressesClick={() => {}} onRevokeClick={() => {}} />
        </Table.Body>
    </Table.Root>`,...(R=(f=c.parameters)==null?void 0:f.docs)==null?void 0:R.source}}};var C,g,A;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`() => <Table.Root css={{
  borderCollapse: "collapse",
  tableLayout: "fixed"
}} w="100%">
        <Table.Body w="full">
            <ApiKeyRow apiKey={{
      id: "4ng6gREj",
      name: "Label Name",
      status: "Active",
      expires_at: null,
      ip_allowlist: []
    }} onViewPermissionsClick={() => {}} onManageIpAddressesClick={() => {}} onRevokeClick={() => {}} />
        </Table.Body>
    </Table.Root>`,...(A=(g=m.parameters)==null?void 0:g.docs)==null?void 0:A.source}}};var v,T,_;y.parameters={...y.parameters,docs:{...(v=y.parameters)==null?void 0:v.docs,source:{originalSource:`() => <Table.Root css={{
  borderCollapse: "collapse",
  tableLayout: "fixed"
}} w="100%">
        <Table.Body w="full">
            <ApiKeyRow apiKey={{
      id: "4ng6gREj",
      name: "Label Name",
      status: "Revoked",
      expires_at: null,
      ip_allowlist: []
    }} onViewPermissionsClick={() => {}} onManageIpAddressesClick={() => {}} onRevokeClick={() => {}} />
        </Table.Body>
    </Table.Root>`,...(_=(T=y.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};var j,K,h;x.parameters={...x.parameters,docs:{...(j=x.parameters)==null?void 0:j.docs,source:{originalSource:`() => <Table.Root css={{
  borderCollapse: "collapse",
  tableLayout: "fixed"
}} w="100%">
        <Table.Body w="full">
            <ApiKeyRow apiKey={{
      id: "789ghi",
      name: "Old Key",
      status: "Expired",
      expires_at: "2025-01-30",
      ip_allowlist: []
    }} onViewPermissionsClick={() => {}} onManageIpAddressesClick={() => {}} onRevokeClick={() => {}} />
        </Table.Body>
    </Table.Root>`,...(h=(K=x.parameters)==null?void 0:K.docs)==null?void 0:h.source}}};var E,B,I;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`() => <Table.Root css={{
  borderCollapse: "collapse",
  tableLayout: "fixed"
}} w="100%">
        <Table.Body w="full">
            <ApiKeyRow apiKey={{
      id: "4ng6gREj",
      name: "Label Name",
      status: "Active",
      expires_at: "2026-11-12",
      ip_allowlist: []
    }} onViewPermissionsClick={() => {}} onManageIpAddressesClick={() => {}} onRevokeClick={() => {}} />
            <ApiKeyRow apiKey={{
      id: "456def",
      name: "Trading Bot",
      status: "Expired",
      expires_at: "2025-01-30",
      ip_allowlist: []
    }} onViewPermissionsClick={() => {}} onManageIpAddressesClick={() => {}} onRevokeClick={() => {}} />
            <ApiKeyRow apiKey={{
      id: "789ghi",
      name: "Old Key",
      status: "Revoked",
      expires_at: null,
      ip_allowlist: []
    }} onViewPermissionsClick={() => {}} onManageIpAddressesClick={() => {}} onRevokeClick={() => {}} />
        </Table.Body>
    </Table.Root>`,...(I=(B=u.parameters)==null?void 0:B.docs)==null?void 0:I.source}}};const Ve=["Active","NoExpiry","Revoked","Expired","MultipleRows"];export{c as Active,x as Expired,u as MultipleRows,m as NoExpiry,y as Revoked,Ve as __namedExportsOrder,Le as default};
