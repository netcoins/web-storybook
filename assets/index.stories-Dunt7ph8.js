import{j as d}from"./jsx-runtime-DE89ct2L.js";import{r as b}from"./index-BSoK-cuW.js";import{C as i}from"./index-BsUbRrI6.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-A-kSCrQ_.js";import"./index-DDyyZQTR.js";import"./index-D2wgYuBc.js";import"./index-BYL_-8bI.js";import"./factory-Cwhf09e3.js";import"./index-BxKCUVUC.js";import"./create-recipe-context-n2l-9hwS.js";import"./flex-C9BYWfbT.js";import"./numericalFormatting-BELVLsDP.js";import"./stringFormatting-B53gBFFC.js";import"./index-Bl1VOBCS.js";import"./iconBase-BODke3et.js";import"./index-DtVdWGnB.js";import"./types-BTt4geaH.js";import"./index.esm-QqN31mq8.js";import"./useColorFormatConverter-BsyhsqBB.js";import"./index-Bs_qAneJ.js";import"./index-CaXM0UyP.js";import"./IconWrapper-CAkeX1u8.js";import"./theme-D-orLjha.js";import"./types-DV4uY1-g.js";import"./color-mode-QG2vxL8s.js";import"./icon-button-DGINGaMk.js";import"./button-BsU2j4Du.js";import"./attr-DhmmAXiK.js";import"./spinner-atKByhki.js";import"./skeleton-CK8f3M6c.js";import"./stack-BB50bpDl.js";import"./input-group-CX15XwNQ.js";import"./field-DdC_K8hI.js";import"./create-slot-recipe-context-C-2NEEB_.js";import"./icon-DwT9FmRv.js";import"./use-field-context-C_G7Geih.js";import"./create-context-CbCkEfFG.js";import"./factory-C3SLuETv.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-C2ourbWx.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-DJObt8pr.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-BCUuTKHx.js";import"./index-A0_ZoYCc.js";import"./index-CFNFaoTb.js";import"./use-locale-context-M64tuzvI.js";try{let n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new n.Error().stack;e&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[e]="0cbd0ae6-e4d3-464a-a234-39abb1529093",n._sentryDebugIdIdentifier="sentry-dbid-0cbd0ae6-e4d3-464a-a234-39abb1529093")}catch{}const de={component:i,tags:["pending"]},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne,currencyTwo:r.currencyTwo})}})}},a={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    mode: "dual",
    currencies: [{
      symbol: "BTC",
      precision: "8"
    }, {
      symbol: "USD",
      precision: "2"
    }] as [CurrencyData, CurrencyData],
    balance: {
      quantity: new Decimal(100),
      focus: "currencyOne"
    },
    exchangeRate: 10000,
    label: "Label"
  },
  render: function Story(args) {
    const [value, setValue] = useState<{
      currencyOne: string;
      currencyTwo: string;
    }>({
      currencyOne: "",
      currencyTwo: ""
    });
    return <CurrencySwitchField mode="dual" currencies={args.currencies} balance={args.balance} exchangeRate={args.exchangeRate} label={args.label} value={value} onTextChange={(values: {
      currencyOne: string;
      currencyTwo: string;
      focus: "currencyOne" | "currencyTwo";
    }) => {
      setValue({
        currencyOne: values.currencyOne,
        currencyTwo: values.currencyTwo
      });
    }} />;
  }
}`,...(l=(u=c.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var m,p,y;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    mode: "single",
    currencies: [{
      symbol: "CAD",
      precision: "2"
    }] as [CurrencyData],
    balance: {
      quantity: new Decimal(100),
      focus: "currencyOne"
    },
    label: "Label"
  },
  render: function Story(args) {
    const [value, setValue] = useState<{
      currencyOne: string;
    }>({
      currencyOne: ""
    });
    return <CurrencySwitchField mode="single" currencies={args.currencies} balance={args.balance} label={args.label} value={value} onTextChange={(values: {
      currencyOne: string;
      focus: "currencyOne";
    }) => {
      setValue({
        currencyOne: values.currencyOne
      });
    }} />;
  }
}`,...(y=(p=a.parameters)==null?void 0:p.docs)==null?void 0:y.source}}};const be=["Default","Single"];export{c as Default,a as Single,be as __namedExportsOrder,de as default};
