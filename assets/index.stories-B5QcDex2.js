import{j as d}from"./jsx-runtime-Dq3k8IFx.js";import{r as b}from"./index-C6uGG4Sy.js";import{C as i}from"./index-CXSlNQVU.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-DECdxhdP.js";import"./index-CUZIowl_.js";import"./index-nyXV5Jp7.js";import"./index-BnpfvGaT.js";import"./factory-CPSeDJrX.js";import"./index-C3KNXUF5.js";import"./create-recipe-context-CL8JRwhE.js";import"./flex-WWxQuYU-.js";import"./numericalFormatting-B9IKSOET.js";import"./stringFormatting-DPTTZGLb.js";import"./index-Bt8LHVvA.js";import"./iconBase-kxDvk9Xx.js";import"./index-BRtQgBtD.js";import"./types-rQkCpiRP.js";import"./index.esm-Cql0iVcy.js";import"./useColorFormatConverter-DWZdduFn.js";import"./index-7cAbvKLR.js";import"./index-lhLmo9DC.js";import"./IconWrapper-DiB9DHdo.js";import"./theme-D-orLjha.js";import"./types-D-2BOJVs.js";import"./color-mode-BkRpTkJz.js";import"./icon-button-GUBY277I.js";import"./button-fFp8SnS_.js";import"./attr-DhmmAXiK.js";import"./spinner-rJLRIimf.js";import"./skeleton-Dc7LNh38.js";import"./stack-DfstqX_C.js";import"./input-group-CWGrQd8r.js";import"./field-BGzmUJ4R.js";import"./create-slot-recipe-context-C-HAMd6v.js";import"./icon-xbnP-b_f.js";import"./use-field-context-BuV1Xp8W.js";import"./create-context-BIWvBYuS.js";import"./factory-Q11Pn6g3.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-DkHz9qJH.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-B0V0xoo4.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-Cc4T_VHA.js";import"./index-DJLhQvSy.js";import"./index-DRA2aJ3V.js";import"./use-locale-context-C7fc4D40.js";try{let n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new n.Error().stack;e&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[e]="0cbd0ae6-e4d3-464a-a234-39abb1529093",n._sentryDebugIdIdentifier="sentry-dbid-0cbd0ae6-e4d3-464a-a234-39abb1529093")}catch{}const de={component:i,tags:["pending"]},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne,currencyTwo:r.currencyTwo})}})}},a={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
