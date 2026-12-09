import{j as e}from"./jsx-runtime-x1Tytal3.js";import{T as f,E as p}from"./index-C0O1hPti.js";import{u as B,v as h,w as _}from"./index-D60mNFrR.js";import{r as W}from"./index-D8l8AF4x.js";import"./iframe-0ASAsA2L.js";import{B as t}from"./index-t6XD91iF.js";import"./flex-BGzDNhQO.js";import"./factory-BV-Ek1Zz.js";import"./button-D9-dCzpz.js";import"./create-recipe-context-DIyWLuUo.js";import"./attr-DhmmAXiK.js";import"./spinner-DTVgMgbR.js";import"./index-CPBUSk2w.js";import"./iconBase-Bycpa1Rk.js";try{let n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},a=new n.Error().stack;a&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[a]="c0397cd0-ddcf-4e67-84bd-ae1a39ef6cb8",n._sentryDebugIdIdentifier="sentry-dbid-c0397cd0-ddcf-4e67-84bd-ae1a39ef6cb8")}catch{}const V={component:f},l=({options:n,initialActive:a,variant:I=p.PRIMARY})=>{const[j,R]=W.useState(a);return e.jsx(f,{options:n,activeOption:j,setActiveOption:R,variant:I,"data-sentry-element":"Sliding","data-sentry-component":"TabsSlidingWrapper","data-sentry-source-file":"index.stories.tsx"})},i={render:()=>e.jsx(t,{maxWidth:"300px",children:e.jsx(l,{initialActive:"buy",options:[{value:"buy",label:"Buy",icon:e.jsx(B,{size:"14px"})},{value:"sell",label:"Sell",icon:e.jsx(h,{size:"14px"})}]})})},s={render:()=>e.jsx(t,{maxWidth:"600px",children:e.jsx(l,{initialActive:"buy",options:[{value:"buy",label:"Buy",icon:e.jsx(B,{size:"14px"})},{value:"sell",label:"Sell",icon:e.jsx(h,{size:"14px"})},{value:"staking",label:"Staking",icon:e.jsx(_,{size:"14px"})}]})})},r={render:()=>e.jsx(t,{maxWidth:"600px",children:e.jsx(l,{variant:p.SECONDARY,initialActive:"",options:[{value:"line",label:"Line"},{value:"candle",label:"Candle"}]})})},o={render:()=>e.jsx(t,{maxWidth:"600px",children:e.jsx(l,{variant:p.TERTIARY,initialActive:"personal",options:[{value:"personal",label:"Personal"},{value:"business",label:"Business"}]})})};var d,c,u;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <Box maxWidth="300px">
            <TabsSlidingWrapper initialActive={"buy"} options={[{
      value: "buy",
      label: "Buy",
      icon: <MdAdd size={"14px"} />
    }, {
      value: "sell",
      label: "Sell",
      icon: <MdRemove size={"14px"} />
    }]} />
        </Box>
}`,...(u=(c=i.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var x,m,b;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <Box maxWidth="600px">
            <TabsSlidingWrapper initialActive={"buy"} options={[{
      value: "buy",
      label: "Buy",
      icon: <MdAdd size={"14px"} />
    }, {
      value: "sell",
      label: "Sell",
      icon: <MdRemove size={"14px"} />
    }, {
      value: "staking",
      label: "Staking",
      icon: <MdAssistant size={"14px"} />
    }]} />
        </Box>
}`,...(b=(m=s.parameters)==null?void 0:m.docs)==null?void 0:b.source}}};var v,T,A;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <Box maxWidth="600px">
            <TabsSlidingWrapper variant={ENUM_SLIDING_TAB_VARIANT.SECONDARY} initialActive={""} options={[{
      value: "line",
      label: "Line"
    }, {
      value: "candle",
      label: "Candle"
    }]} />
        </Box>
}`,...(A=(T=r.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var y,S,g;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <Box maxWidth="600px">
            <TabsSlidingWrapper variant={ENUM_SLIDING_TAB_VARIANT.TERTIARY} initialActive={"personal"} options={[{
      value: "personal",
      label: "Personal"
    }, {
      value: "business",
      label: "Business"
    }]} />
        </Box>
}`,...(g=(S=o.parameters)==null?void 0:S.docs)==null?void 0:g.source}}};const q=["TwoOptions","ThreeOptions","SecTwoOptions","TertiaryTwoOptions"];export{r as SecTwoOptions,o as TertiaryTwoOptions,s as ThreeOptions,i as TwoOptions,q as __namedExportsOrder,V as default};
