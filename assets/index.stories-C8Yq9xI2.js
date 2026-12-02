import{j as d}from"./jsx-runtime-BuUsmdv7.js";import{r as b}from"./index-BuCp0zXg.js";import{C as i}from"./index-BCbO3ijj.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-D5rU0EJ4.js";import"./index-DDoHI4jR.js";import"./index-D6t9JJ-j.js";import"./index-Cl0WHJci.js";import"./factory-BNecexYy.js";import"./index-FiyX4M3V.js";import"./create-recipe-context-RNByVXIN.js";import"./flex-Cp7ngv5Y.js";import"./numericalFormatting-BQSdUX2i.js";import"./stringFormatting-BS5dkEMV.js";import"./index-BjHXkTdO.js";import"./iconBase-DbMJ2192.js";import"./index-CJVGnx7B.js";import"./types-aqA3Dao8.js";import"./index.esm-CDs_F_a_.js";import"./useColorFormatConverter-xoGaEatl.js";import"./index-w-IAxHo0.js";import"./index-mD403aVO.js";import"./IconWrapper-C9Dw6ejt.js";import"./theme-D-orLjha.js";import"./types-Dv6444xy.js";import"./color-mode-CfUf8OFF.js";import"./icon-button-DOmISv7_.js";import"./button-BYvlMyIx.js";import"./attr-DhmmAXiK.js";import"./spinner-C58LLFwZ.js";import"./skeleton-4XqFfe2B.js";import"./stack-B9UxDu_J.js";import"./input-group-B_y6jFjG.js";import"./field-CJWRiisE.js";import"./create-slot-recipe-context-DsJ-VtDJ.js";import"./icon-CUzGZPZU.js";import"./use-field-context-88QDqd1X.js";import"./create-context-DtCI7LG3.js";import"./factory-CUk3VBOr.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-DYwyhCuX.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-B9D4my3B.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-5_PGpCEF.js";import"./index-DvocUzff.js";import"./index-DWwiHAiA.js";import"./use-locale-context-IjANhFEl.js";try{let n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new n.Error().stack;e&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[e]="0cbd0ae6-e4d3-464a-a234-39abb1529093",n._sentryDebugIdIdentifier="sentry-dbid-0cbd0ae6-e4d3-464a-a234-39abb1529093")}catch{}const de={component:i,tags:["pending"]},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne,currencyTwo:r.currencyTwo})}})}},a={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
