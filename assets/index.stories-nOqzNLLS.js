import{j as d}from"./jsx-runtime-CEQw7mGi.js";import{r as b}from"./index-DrNhQEAp.js";import{C as i}from"./index-BOgJYkCR.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-DNQyViO2.js";import"./index-D_FR4PeV.js";import"./index-CMmC_8x8.js";import"./index-cdpnO1ZA.js";import"./factory-BSuHl_pS.js";import"./index-Ao7leT49.js";import"./create-recipe-context-BKpP2gQ3.js";import"./flex-DLgZDL5G.js";import"./numericalFormatting-CrbbxLj8.js";import"./stringFormatting-BkrI_Ox8.js";import"./index-BY5G6NTK.js";import"./iconBase-DcbL1bRk.js";import"./index-CnH4OxuV.js";import"./types-B6tZWeW2.js";import"./index.esm-DQly9C8v.js";import"./useColorFormatConverter-UNXHbzTY.js";import"./index-BzhlnWli.js";import"./index-Ca0CO9Sj.js";import"./IconWrapper-OPh-InHf.js";import"./theme-BhbXTZGn.js";import"./types-CzugXkrh.js";import"./color-mode-BASxgGuw.js";import"./icon-button-6Ky9XGkW.js";import"./button-1AgFFJPq.js";import"./attr-DhmmAXiK.js";import"./spinner-CwOqL5qM.js";import"./skeleton-B6ROz8aN.js";import"./stack-DWcDmRcR.js";import"./input-group-Bx5ZSep3.js";import"./field-BM3CHjH-.js";import"./create-slot-recipe-context-CGNeq7WV.js";import"./icon-D3fq4OiZ.js";import"./use-field-context-BNpksWfQ.js";import"./create-context-ChJuzsIt.js";import"./factory-D-uncBbx.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-BvA_4mQI.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-kIbWLJpa.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-DY_Mf5IE.js";import"./index-Df8fUS_H.js";import"./index-iHEy07N0.js";import"./use-locale-context-0dR0q8KD.js";import"./menu-GWMIRUh-.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-DZjwc-wq.js";import"./use-event-DlYHkpUR.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new r.Error().stack;e&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[e]="5dfe2cd6-1b98-45e5-9aa6-47fd78866668",r._sentryDebugIdIdentifier="sentry-dbid-5dfe2cd6-1b98-45e5-9aa6-47fd78866668")}catch{}const Se={component:i},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne,currencyTwo:n.currencyTwo})}})}},t={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
