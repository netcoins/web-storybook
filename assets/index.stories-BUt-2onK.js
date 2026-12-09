import{j as d}from"./jsx-runtime-x1Tytal3.js";import{r as b}from"./index-D8l8AF4x.js";import{C as i}from"./index-CB12HOuJ.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-0ASAsA2L.js";import"./index-DowaViQK.js";import"./index-Dgxzq0QD.js";import"./index-t6XD91iF.js";import"./factory-BV-Ek1Zz.js";import"./index-CPBUSk2w.js";import"./create-recipe-context-DIyWLuUo.js";import"./flex-BGzDNhQO.js";import"./numericalFormatting-DmWvaUwi.js";import"./stringFormatting-CmN3QXID.js";import"./index-D60mNFrR.js";import"./iconBase-Bycpa1Rk.js";import"./index-DEqdfXyg.js";import"./types-CtVMzBc3.js";import"./index.esm-BNBhHbjq.js";import"./useColorFormatConverter-BDzGm6n0.js";import"./index-DLq4S3Dv.js";import"./index-C3HBWFAB.js";import"./IconWrapper-BpfPjHvj.js";import"./theme-D-orLjha.js";import"./types-CxNk5V05.js";import"./color-mode-DqO6dwXU.js";import"./icon-button-C4q7EaFS.js";import"./button-D9-dCzpz.js";import"./attr-DhmmAXiK.js";import"./spinner-DTVgMgbR.js";import"./skeleton-D8gY-vqJ.js";import"./stack-BlnnNJbU.js";import"./input-group-C5aSiG_q.js";import"./field-DFcFz8sZ.js";import"./create-slot-recipe-context-CkcmP-Cr.js";import"./icon-DbpSHZxh.js";import"./use-field-context-CEG3sttS.js";import"./create-context-CgLVKD3O.js";import"./factory-Dfyd1GpN.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-BvOxrbHj.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-B7o1aRxR.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-CWkPubvi.js";import"./index-CwbZskf9.js";import"./index-C4g-xn2z.js";import"./use-locale-context-C0SdUeXO.js";try{let n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new n.Error().stack;e&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[e]="0cbd0ae6-e4d3-464a-a234-39abb1529093",n._sentryDebugIdIdentifier="sentry-dbid-0cbd0ae6-e4d3-464a-a234-39abb1529093")}catch{}const de={component:i,tags:["pending"]},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne,currencyTwo:r.currencyTwo})}})}},a={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
