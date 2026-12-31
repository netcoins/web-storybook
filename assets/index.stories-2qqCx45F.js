import{j as d}from"./jsx-runtime-tKJSBPf6.js";import{r as b}from"./index-HigtaQTR.js";import{C as i}from"./index-CJfeMSji.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-DOryLiCV.js";import"./index-QYrgy26P.js";import"./index-dTQ5SeJg.js";import"./index-B40-U7jk.js";import"./factory-Fz8a4ae9.js";import"./index-DkYfXc0y.js";import"./create-recipe-context-R334ZgfS.js";import"./flex-CoOjiDVk.js";import"./numericalFormatting-CHKrE7V3.js";import"./stringFormatting-T-0PvLhh.js";import"./index-Biqj68eo.js";import"./iconBase-DvcpcSrn.js";import"./index-h_KkucrG.js";import"./types-C60E1Aw6.js";import"./index.esm-C_ZE9sp5.js";import"./useColorFormatConverter-BzbX8Dzi.js";import"./index-CyJfPl0i.js";import"./index-BKs2YTQU.js";import"./IconWrapper-CJ57Xk47.js";import"./theme-BhbXTZGn.js";import"./types-7HO76V7D.js";import"./color-mode-DXLW4pW4.js";import"./icon-button-BoVLJ3bO.js";import"./button-hvu8P_Tf.js";import"./attr-DhmmAXiK.js";import"./spinner-CtVWDDnp.js";import"./skeleton-C6euhc4R.js";import"./stack-CUEc_HVX.js";import"./input-group-CabDrx14.js";import"./field-CSQqDlmH.js";import"./create-slot-recipe-context-DXfy0wFS.js";import"./icon-DBoSq1gJ.js";import"./use-field-context-YIDoPIP1.js";import"./create-context-C6Oc0sX7.js";import"./factory-BYtetPkg.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-h9zxVN1G.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-DMWn4b8u.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-u3mNxEVI.js";import"./index-6zXJb83q.js";import"./index-B2f4Anca.js";import"./use-locale-context-DbUXT9L2.js";import"./menu-DAjKHt_r.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-DQHQEpRP.js";import"./use-event-BhMCMvK2.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new r.Error().stack;e&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[e]="5dfe2cd6-1b98-45e5-9aa6-47fd78866668",r._sentryDebugIdIdentifier="sentry-dbid-5dfe2cd6-1b98-45e5-9aa6-47fd78866668")}catch{}const Se={component:i},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne,currencyTwo:n.currencyTwo})}})}},t={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
