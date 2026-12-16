import{j as e}from"./jsx-runtime-Dq3k8IFx.js";import{i as P}from"./index-Cxe5L5sv.js";import{I as M}from"./index--gyIDp6C.js";import{a as f}from"./numericalFormatting-B9IKSOET.js";import{D as p}from"./decimal-C6g1TQWS.js";import{r as b}from"./index-C6uGG4Sy.js";import"./iframe-DECdxhdP.js";import{u as I}from"./useTranslation-Cyqv6WVb.js";import{F as c}from"./flex-WWxQuYU-.js";import{T as a}from"./index-C3KNXUF5.js";import{I as D}from"./image-Q9cQe8Vc.js";import{B as E}from"./index-BnpfvGaT.js";import{T as v,e as B,b as h,d as n,a as U,c as o}from"./table-CQyN6-ZM.js";import{A as u,S as x}from"./types-BIS62m33.js";import"./ada-DdEaAUc1.js";import"./btc-CNRURAO_.js";import"./eth-Rbed9pP_.js";import"./sol-DhXqqGh8.js";import"./index-Bk_EXwG5.js";import"./button-fFp8SnS_.js";import"./factory-CPSeDJrX.js";import"./create-recipe-context-CL8JRwhE.js";import"./attr-DhmmAXiK.js";import"./spinner-rJLRIimf.js";import"./icon-xbnP-b_f.js";import"./index-C23m0dHF.js";import"./iconBase-kxDvk9Xx.js";import"./portal-B8rsPK5_.js";import"./index-DzMh4kgF.js";import"./index-DJLhQvSy.js";import"./index-DRA2aJ3V.js";import"./use-environment-context-DkHz9qJH.js";import"./create-context-BIWvBYuS.js";import"./menu-Cj-SaNND.js";import"./create-slot-recipe-context-C-HAMd6v.js";import"./icons-B0V0xoo4.js";import"./create-split-props-1H4FxmAF.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-DvUa-HSm.js";import"./index-BLVBAjsL.js";import"./index-Cc4T_VHA.js";import"./use-event-rkvz7abX.js";import"./index-C3A7Sy7F.js";import"./index-pW82Y0Cx.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";import"./use-locale-context-C7fc4D40.js";import"./factory-Q11Pn6g3.js";import"./stringFormatting-DPTTZGLb.js";import"./context-D1iHvFdj.js";try{let r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},i=new r.Error().stack;i&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[i]="5760baf2-98a4-42d2-949d-66a498490f24",r._sentryDebugIdIdentifier="sentry-dbid-5760baf2-98a4-42d2-949d-66a498490f24")}catch{}const l={base:2,lg:6},g=({stakes:r,onStakeMorePress:i,onUnstakePress:w,onViewDetailsPress:A})=>{const{t:s}=I("staking"),j=b.useCallback(t=>P[t],[]),k=b.useCallback((t,m)=>{const C=new p(t).gt(0),y=[{text:s("dashboard.earnMore"),onClick:()=>i(m)},{text:s("dashboard.viewDetails"),onClick:()=>A(m)}];return C&&y.splice(1,0,{text:s("dashboard.unstake"),onClick:()=>w(m)}),y},[]);return e.jsx(c,{flexDir:"column",w:"100%","data-sentry-element":"Flex","data-sentry-component":"MyStakesTable","data-sentry-source-file":"index.tsx",children:e.jsxs(v,{"data-sentry-element":"Table.Root","data-sentry-source-file":"index.tsx",children:[e.jsx(B,{"data-sentry-element":"Table.Header","data-sentry-source-file":"index.tsx",children:e.jsxs(h,{css:{"& th":{textTransform:"none",height:{base:8,sm:10},paddingTop:0,paddingBottom:0,borderBottom:"1px solid",borderColor:"grey.light.10"}},bg:"grey.light.5","data-sentry-element":"Table.Row","data-sentry-source-file":"index.tsx",children:[e.jsx(n,{px:0,pl:2,w:{sm:"25%",base:"50%"},"data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx",children:e.jsx(a,{textStyle:"ManropeSemiboldXSmall",color:"grey.light.90",textTransform:"none","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:s("dashboard.cryptoAssets")})}),e.jsx(n,{pr:0,pl:l,display:{sm:"table-cell",base:"none"},w:"25%",textAlign:"right","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx",children:e.jsx(a,{textStyle:"ManropeSemiboldXSmall",color:"grey.light.90",textTransform:"none","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:s("dashboard.stakedBalance")})}),e.jsx(n,{pr:0,pl:l,display:{lg:"table-cell",base:"none"},w:"25%",textAlign:"right","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx"}),e.jsx(n,{pr:0,pl:l,w:{lg:"25%",base:"50%"},textAlign:"right","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx",children:e.jsx(a,{textStyle:"ManropeSemiboldXSmall",color:"grey.light.90",textTransform:"none","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:s("dashboard.lifetimeRewards")})}),e.jsx(n,{width:"40px","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx"})]})}),e.jsx(U,{"data-sentry-element":"Table.Body","data-sentry-source-file":"index.tsx",children:r.map(t=>e.jsxs(h,{w:"full",css:{"& td":{paddingLeft:0,paddingRight:0,paddingTop:4,paddingBottom:3,height:14},"& td:not(:first-of-type):not(:last-of-type)":{paddingLeft:l}},children:[e.jsx(o,{children:e.jsxs(c,{gap:3,alignItems:"center",children:[e.jsx(D,{src:j(t.asset.toLocaleLowerCase()),width:{base:"28px",sm:"42px"},height:{base:"28px",sm:"42px"},alt:"Bitcoin icon",borderRadius:"full"}),e.jsxs(c,{flexDir:"column",children:[e.jsx(a,{textStyle:"ManropeSemiboldBodySmall",children:t.name}),e.jsx(a,{textStyle:{base:"ManropeSemiboldBodySmall",sm:"ManropeSemiboldXSmall"},color:"grey.light.50",children:t.asset.toUpperCase()})]})]})}),e.jsx(o,{textAlign:"right",display:{base:"none",sm:"table-cell"},children:e.jsxs(a,{textStyle:"ManropeSemiboldBodySmall",whiteSpace:{lg:"nowrap"},children:[f(new p(t.value),{precision:Number(t.precision),removeZerosAtTheEnd:!0})," ",t.asset.toUpperCase()]})}),e.jsx(o,{textAlign:"center",display:{base:"none",lg:"table-cell"},children:e.jsx(a,{textStyle:"ManropeSemiboldBodySmall",whiteSpace:"nowrap",children:t.interest_range+" "+s(t.compounds?"dashboard.apy":"dashboard.apr")})}),e.jsx(o,{textAlign:"right",children:e.jsxs(a,{textStyle:"ManropeSemiboldBodySmall",children:[f(new p(t.lifetime_rewards),{precision:Number(t.precision),removeZerosAtTheEnd:!0})," ",t.asset.toUpperCase()]})}),e.jsx(o,{w:"40px",children:e.jsx(E,{display:"inline-block",verticalAlign:"middle",ml:2,children:e.jsx(M,{items:k(t.value,t)})})})]},t.asset))})]})})};try{g.displayName="MyStakesTable",g.__docgenInfo={description:"",displayName:"MyStakesTable",props:{stakes:{defaultValue:null,description:"",name:"stakes",required:!0,type:{name:'(APIStake & Pick<StakingInfo, "lifetime_rewards" | "interest_range" | "compounds"> & Pick<AssetDetailsFull, "name" | "precision">)[]'}},onStakeMorePress:{defaultValue:null,description:"",name:"onStakeMorePress",required:!0,type:{name:"(stake: APIStake) => void"}},onUnstakePress:{defaultValue:null,description:"",name:"onUnstakePress",required:!0,type:{name:"(stake: APIStake) => void"}},onViewDetailsPress:{defaultValue:null,description:"",name:"onViewDetailsPress",required:!0,type:{name:"(stake: APIStake) => void"}}}}}catch{}const ve={component:g,tags:["pending"]},d={args:{stakes:[{uuid:"1",asset:x.ATOM,aggregate:"1",type:u.STAKE,pending:!1,value:"1",asset_price:"1",completed_at:"1",completed_timer:1,created_at:"1",lifetime_rewards:"1",interest_range:"1",compounds:!0,name:"Cosmos",precision:"8"},{uuid:"2",asset:x.SOL,aggregate:"1",type:u.UNSTAKE,pending:!1,value:"1",asset_price:"1",completed_at:"1",completed_timer:1,created_at:"1",lifetime_rewards:"1",interest_range:"1",compounds:!0,name:"Solana",precision:"8"},{uuid:"3",asset:x.ETH,aggregate:"1",type:u.STAKE,pending:!1,value:"1",asset_price:"1",completed_at:"1",completed_timer:1,created_at:"1",lifetime_rewards:"1",interest_range:"1",compounds:!0,name:"Ethereum",precision:"8"}],onStakeMorePress:()=>{},onUnstakePress:()=>{},onViewDetailsPress:()=>{}}};var S,_,T;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    stakes: [{
      uuid: "1",
      asset: StakeCryptoAssets.ATOM,
      aggregate: "1",
      type: APIStakeType.STAKE,
      pending: false,
      value: "1",
      asset_price: "1",
      completed_at: "1",
      completed_timer: 1,
      created_at: "1",
      lifetime_rewards: "1",
      interest_range: "1",
      compounds: true,
      name: "Cosmos",
      precision: "8"
    }, {
      uuid: "2",
      asset: StakeCryptoAssets.SOL,
      aggregate: "1",
      type: APIStakeType.UNSTAKE,
      pending: false,
      value: "1",
      asset_price: "1",
      completed_at: "1",
      completed_timer: 1,
      created_at: "1",
      lifetime_rewards: "1",
      interest_range: "1",
      compounds: true,
      name: "Solana",
      precision: "8"
    }, {
      uuid: "3",
      asset: StakeCryptoAssets.ETH,
      aggregate: "1",
      type: APIStakeType.STAKE,
      pending: false,
      value: "1",
      asset_price: "1",
      completed_at: "1",
      completed_timer: 1,
      created_at: "1",
      lifetime_rewards: "1",
      interest_range: "1",
      compounds: true,
      name: "Ethereum",
      precision: "8"
    }],
    onStakeMorePress: () => {},
    onUnstakePress: () => {},
    onViewDetailsPress: () => {}
  }
}`,...(T=(_=d.parameters)==null?void 0:_.docs)==null?void 0:T.source}}};const Be=["Default"];export{d as Default,Be as __namedExportsOrder,ve as default};
