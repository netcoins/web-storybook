import{j as d}from"./jsx-runtime-BMCJ40xb.js";import{r as b}from"./index-RjP37nKy.js";import{C as i}from"./index-hH4syhSq.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-DIByjGQx.js";import"./index-Bwh_sxW-.js";import"./index-D8r0XD5T.js";import"./index-Bt-5d5qn.js";import"./factory-DVFOPplt.js";import"./index-C-fPo66P.js";import"./create-recipe-context-BVEySvie.js";import"./flex-CW9YGnCx.js";import"./numericalFormatting-J0wANXP6.js";import"./stringFormatting-DlNpTT_1.js";import"./index-62vTr3io.js";import"./iconBase-BFL2lXdW.js";import"./index-mFsM7aXs.js";import"./types-fuTuPdX6.js";import"./index.esm-D1sOdYsB.js";import"./useColorFormatConverter-8zoOyyWf.js";import"./index-CfwhUT3F.js";import"./index-ogIKPzev.js";import"./IconWrapper-CtscOSDQ.js";import"./theme-BhbXTZGn.js";import"./types-CwTN5RUz.js";import"./color-mode-yRO9pdFz.js";import"./icon-button-BrEEHNTc.js";import"./button-C8m2nide.js";import"./attr-DhmmAXiK.js";import"./spinner-sxbGC5TI.js";import"./skeleton-BgWbpJOK.js";import"./stack-YSPo0eLa.js";import"./input-group-D65fDyG-.js";import"./field-BpzTnLJZ.js";import"./create-slot-recipe-context-MzKi3YGA.js";import"./icon-DT4wePiZ.js";import"./use-field-context-DJqwjo4u.js";import"./create-context-CMFRJhcz.js";import"./factory-En-QsK-l.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-CKIVAf-s.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-C_nIZ99r.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-DT8QRpIn.js";import"./index-DoXY_x8t.js";import"./index-nqgJwgS2.js";import"./use-locale-context-Bh9pw3p-.js";import"./menu-Bo62QHvw.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-C1TDWoIW.js";import"./use-event-BdLaP4Ew.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new r.Error().stack;e&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[e]="5dfe2cd6-1b98-45e5-9aa6-47fd78866668",r._sentryDebugIdIdentifier="sentry-dbid-5dfe2cd6-1b98-45e5-9aa6-47fd78866668")}catch{}const Se={component:i},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne,currencyTwo:n.currencyTwo})}})}},t={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(l=(u=c.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var m,p,y;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(y=(p=t.parameters)==null?void 0:p.docs)==null?void 0:y.source}}};const Te=["Default","Single"];export{c as Default,t as Single,Te as __namedExportsOrder,Se as default};
