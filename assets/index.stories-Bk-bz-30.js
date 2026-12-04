import{j as d}from"./jsx-runtime-B3efmJMk.js";import{r as b}from"./index-BZnF4b4T.js";import{C as i}from"./index-6KX1ZcVQ.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-BvVFw0VT.js";import"./index-CR0WTvOl.js";import"./index-C02HXm9d.js";import"./index-CpDrbSst.js";import"./factory-CgHgmzqS.js";import"./index-RtgzYxYQ.js";import"./create-recipe-context-jdMDA3lw.js";import"./flex-BGR_g8Fw.js";import"./numericalFormatting-pWRluEXy.js";import"./stringFormatting-BIGQriPJ.js";import"./index-q6ni8JcK.js";import"./iconBase-DFS6W_9v.js";import"./index-CScMASYv.js";import"./types-BFApEsge.js";import"./index.esm-BzGaT8kZ.js";import"./useColorFormatConverter-BxSSMkz-.js";import"./index-Bc84n_yB.js";import"./index-do3Q4qK5.js";import"./IconWrapper-dMI9RKT_.js";import"./theme-D-orLjha.js";import"./types-6OWVJWAg.js";import"./color-mode-BGBDTeZY.js";import"./icon-button-BDPKi3W_.js";import"./button-fuf6cQ33.js";import"./attr-DhmmAXiK.js";import"./spinner-BB3s1rmo.js";import"./skeleton-CSQ1JPh2.js";import"./stack-D00cstP1.js";import"./input-group-C4MMEApC.js";import"./field-rGZPetbE.js";import"./create-slot-recipe-context-Bmu7EpoG.js";import"./icon-Bx4Qdi-F.js";import"./use-field-context-C-Rvhbto.js";import"./create-context-J1lWTQS4.js";import"./factory-DmiqZTfn.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-FzcxlW3K.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-IQbsS0T5.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-B2g7r47g.js";import"./index-DwwC8aHv.js";import"./index-pQvMaVf5.js";import"./use-locale-context-CxJK0Mgz.js";try{let n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new n.Error().stack;e&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[e]="0cbd0ae6-e4d3-464a-a234-39abb1529093",n._sentryDebugIdIdentifier="sentry-dbid-0cbd0ae6-e4d3-464a-a234-39abb1529093")}catch{}const de={component:i,tags:["pending"]},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne,currencyTwo:r.currencyTwo})}})}},a={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[t,o]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:t,onTextChange:r=>{o({currencyOne:r.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
