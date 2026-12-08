import{j as d}from"./jsx-runtime-DYNtLC5A.js";import{r as b}from"./index-CD4pz8BS.js";import{C as i}from"./index-CaMGqHQy.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-C9CzEnNv.js";import"./index-BWRMZ-rv.js";import"./index-5McUrre7.js";import"./index-izee3eU9.js";import"./factory-rUWR5bEM.js";import"./index-BX9I0oC6.js";import"./create-recipe-context-Dpp7Z_gM.js";import"./flex-Bre8uMFf.js";import"./numericalFormatting-CKfaEnii.js";import"./stringFormatting-CUF-0nvC.js";import"./index-C0kmF-1Z.js";import"./iconBase-BWFw4UgR.js";import"./index-CPM5Zqqq.js";import"./types-DtXJ66gM.js";import"./index.esm-X4b6spTF.js";import"./useColorFormatConverter-s4YguMY1.js";import"./index-Cl8Px06h.js";import"./index-sVnylgFf.js";import"./IconWrapper-C43NGkRI.js";import"./theme-D-orLjha.js";import"./types-CckQzoAI.js";import"./color-mode-gIst0UYv.js";import"./icon-button-BIpqkxLl.js";import"./button-DTe6kVAV.js";import"./attr-DhmmAXiK.js";import"./spinner-BW3qn1OD.js";import"./skeleton-D8uHd2Au.js";import"./stack-DhKTtImV.js";import"./input-group-B9aIb1ne.js";import"./field-CtynKGQc.js";import"./create-slot-recipe-context-CeC_FwMf.js";import"./icon-BtZBFd13.js";import"./use-field-context-BIJVs_ha.js";import"./create-context-pwVCHts7.js";import"./factory-DgnI2suz.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-ClOfl9_b.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-BDhGbPN1.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-BixlLgSu.js";import"./index-DU9ceGwp.js";import"./index-Cvs3lB-r.js";import"./use-locale-context-BGlsqkzF.js";try{let n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new n.Error().stack;e&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[e]="0cbd0ae6-e4d3-464a-a234-39abb1529093",n._sentryDebugIdIdentifier="sentry-dbid-0cbd0ae6-e4d3-464a-a234-39abb1529093")}catch{}const de={component:i,tags:["pending"]},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne,currencyTwo:r.currencyTwo})}})}},a={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
