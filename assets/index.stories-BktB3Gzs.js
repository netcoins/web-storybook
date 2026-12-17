import{j as e}from"./jsx-runtime-B0sh_iru.js";import{i as P}from"./index-BR5uuIBa.js";import{I as M}from"./index-Cv4TsnRF.js";import{a as f}from"./numericalFormatting-DWO2CBoD.js";import{D as p}from"./decimal-C6g1TQWS.js";import{r as b}from"./index-G9cfwprV.js";import"./iframe-B_ToKTvH.js";import{u as I}from"./useTranslation-CHoMShJU.js";import{F as c}from"./flex-CIOfxUJN.js";import{T as a}from"./index-Peqp4Q3G.js";import{I as D}from"./image-C5ATdAZ0.js";import{B as E}from"./index-DBsaqJTh.js";import{T as v,e as B,b as h,d as n,a as U,c as o}from"./table-DQsN-5dF.js";import{A as u,S as x}from"./types-Doqpb-ur.js";import"./ada-DdEaAUc1.js";import"./btc-CNRURAO_.js";import"./eth-Rbed9pP_.js";import"./sol-DhXqqGh8.js";import"./index-DQEdeMiK.js";import"./button-RJLaNM7L.js";import"./factory-BXokE6sH.js";import"./create-recipe-context-B7ABnu1O.js";import"./attr-DhmmAXiK.js";import"./spinner-uKEuYLs-.js";import"./icon-YuUZonvS.js";import"./index-DMy_G5ax.js";import"./iconBase--b2PfOw_.js";import"./portal-C_GhYU8W.js";import"./index-DzMh4kgF.js";import"./index-CGmJ3m8O.js";import"./index-Bxb31LdK.js";import"./use-environment-context-DOQKRAVF.js";import"./create-context-DcvUN-tZ.js";import"./menu-oL_2XgtR.js";import"./create-slot-recipe-context-CfIS_3SW.js";import"./icons-CMiO7jXs.js";import"./create-split-props-1H4FxmAF.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-C1P-u-ki.js";import"./index-BLVBAjsL.js";import"./index-hADJIiZ5.js";import"./use-event-DFr0-18c.js";import"./index-C3A7Sy7F.js";import"./index-pW82Y0Cx.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";import"./use-locale-context-DX5qJL9j.js";import"./factory-CwPxihZo.js";import"./stringFormatting-DCFbmVKb.js";import"./context-B7WiQVkU.js";try{let r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},i=new r.Error().stack;i&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[i]="8f335477-9946-4bd7-8464-7f591c9c0999",r._sentryDebugIdIdentifier="sentry-dbid-8f335477-9946-4bd7-8464-7f591c9c0999")}catch{}const l={base:2,lg:6},g=({stakes:r,onStakeMorePress:i,onUnstakePress:w,onViewDetailsPress:A})=>{const{t:s}=I("staking"),j=b.useCallback(t=>P[t],[]),k=b.useCallback((t,m)=>{const C=new p(t).gt(0),y=[{text:s("dashboard.earnMore"),onClick:()=>i(m)},{text:s("dashboard.viewDetails"),onClick:()=>A(m)}];return C&&y.splice(1,0,{text:s("dashboard.unstake"),onClick:()=>w(m)}),y},[]);return e.jsx(c,{flexDir:"column",w:"100%","data-sentry-element":"Flex","data-sentry-component":"MyStakesTable","data-sentry-source-file":"index.tsx",children:e.jsxs(v,{"data-sentry-element":"Table.Root","data-sentry-source-file":"index.tsx",children:[e.jsx(B,{"data-sentry-element":"Table.Header","data-sentry-source-file":"index.tsx",children:e.jsxs(h,{css:{"& th":{textTransform:"none",height:{base:8,sm:10},paddingTop:0,paddingBottom:0,borderBottom:"1px solid",borderColor:"grey.light.10"}},bg:"grey.light.5","data-sentry-element":"Table.Row","data-sentry-source-file":"index.tsx",children:[e.jsx(n,{px:0,pl:2,w:{sm:"25%",base:"50%"},"data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx",children:e.jsx(a,{textStyle:"ManropeSemiboldXSmall",color:"grey.light.90",textTransform:"none","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:s("dashboard.cryptoAssets")})}),e.jsx(n,{pr:0,pl:l,display:{sm:"table-cell",base:"none"},w:"25%",textAlign:"right","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx",children:e.jsx(a,{textStyle:"ManropeSemiboldXSmall",color:"grey.light.90",textTransform:"none","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:s("dashboard.stakedBalance")})}),e.jsx(n,{pr:0,pl:l,display:{lg:"table-cell",base:"none"},w:"25%",textAlign:"right","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx"}),e.jsx(n,{pr:0,pl:l,w:{lg:"25%",base:"50%"},textAlign:"right","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx",children:e.jsx(a,{textStyle:"ManropeSemiboldXSmall",color:"grey.light.90",textTransform:"none","data-sentry-element":"Text","data-sentry-source-file":"index.tsx",children:s("dashboard.lifetimeRewards")})}),e.jsx(n,{width:"40px","data-sentry-element":"Table.ColumnHeader","data-sentry-source-file":"index.tsx"})]})}),e.jsx(U,{"data-sentry-element":"Table.Body","data-sentry-source-file":"index.tsx",children:r.map(t=>e.jsxs(h,{w:"full",css:{"& td":{paddingLeft:0,paddingRight:0,paddingTop:4,paddingBottom:3,height:14},"& td:not(:first-of-type):not(:last-of-type)":{paddingLeft:l}},children:[e.jsx(o,{children:e.jsxs(c,{gap:3,alignItems:"center",children:[e.jsx(D,{src:j(t.asset.toLocaleLowerCase()),width:{base:"28px",sm:"42px"},height:{base:"28px",sm:"42px"},alt:"Bitcoin icon",borderRadius:"full"}),e.jsxs(c,{flexDir:"column",children:[e.jsx(a,{textStyle:"ManropeSemiboldBodySmall",children:t.name}),e.jsx(a,{textStyle:{base:"ManropeSemiboldBodySmall",sm:"ManropeSemiboldXSmall"},color:"grey.light.50",children:t.asset.toUpperCase()})]})]})}),e.jsx(o,{textAlign:"right",display:{base:"none",sm:"table-cell"},children:e.jsxs(a,{textStyle:"ManropeSemiboldBodySmall",whiteSpace:{lg:"nowrap"},children:[f(new p(t.value),{precision:Number(t.precision),removeZerosAtTheEnd:!0})," ",t.asset.toUpperCase()]})}),e.jsx(o,{textAlign:"center",display:{base:"none",lg:"table-cell"},children:e.jsx(a,{textStyle:"ManropeSemiboldBodySmall",whiteSpace:"nowrap",children:t.interest_range+" "+s(t.compounds?"dashboard.apy":"dashboard.apr")})}),e.jsx(o,{textAlign:"right",children:e.jsxs(a,{textStyle:"ManropeSemiboldBodySmall",children:[f(new p(t.lifetime_rewards),{precision:Number(t.precision),removeZerosAtTheEnd:!0})," ",t.asset.toUpperCase()]})}),e.jsx(o,{w:"40px",children:e.jsx(E,{display:"inline-block",verticalAlign:"middle",ml:2,children:e.jsx(M,{items:k(t.value,t)})})})]},t.asset))})]})})};try{g.displayName="MyStakesTable",g.__docgenInfo={description:"",displayName:"MyStakesTable",props:{stakes:{defaultValue:null,description:"",name:"stakes",required:!0,type:{name:'(APIStake & Pick<StakingInfo, "compounds" | "interest_range" | "lifetime_rewards"> & Pick<AssetDetailsFull, "name" | "precision">)[]'}},onStakeMorePress:{defaultValue:null,description:"",name:"onStakeMorePress",required:!0,type:{name:"(stake: APIStake) => void"}},onUnstakePress:{defaultValue:null,description:"",name:"onUnstakePress",required:!0,type:{name:"(stake: APIStake) => void"}},onViewDetailsPress:{defaultValue:null,description:"",name:"onViewDetailsPress",required:!0,type:{name:"(stake: APIStake) => void"}}}}}catch{}const ve={component:g},d={args:{stakes:[{uuid:"1",asset:x.ATOM,aggregate:"1",type:u.STAKE,pending:!1,value:"1",asset_price:"1",completed_at:"1",completed_timer:1,created_at:"1",lifetime_rewards:"1",interest_range:"1",compounds:!0,name:"Cosmos",precision:"8"},{uuid:"2",asset:x.SOL,aggregate:"1",type:u.UNSTAKE,pending:!1,value:"1",asset_price:"1",completed_at:"1",completed_timer:1,created_at:"1",lifetime_rewards:"1",interest_range:"1",compounds:!0,name:"Solana",precision:"8"},{uuid:"3",asset:x.ETH,aggregate:"1",type:u.STAKE,pending:!1,value:"1",asset_price:"1",completed_at:"1",completed_timer:1,created_at:"1",lifetime_rewards:"1",interest_range:"1",compounds:!0,name:"Ethereum",precision:"8"}],onStakeMorePress:()=>{},onUnstakePress:()=>{},onViewDetailsPress:()=>{}}};var S,_,T;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
