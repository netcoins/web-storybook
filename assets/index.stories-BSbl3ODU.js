import{j as d}from"./jsx-runtime-BxwPOpSH.js";import{r as b}from"./index-DUbQq-ge.js";import{C as i}from"./index-CwUFFo--.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-DgTvBcVe.js";import"./index-BzkQ1xtl.js";import"./index-Cey9LKpB.js";import"./index-Gedu3HAU.js";import"./factory-BYW7bb9O.js";import"./index-DZhvi2xk.js";import"./create-recipe-context-tH46JwfB.js";import"./flex-DWN7P-LG.js";import"./numericalFormatting-Dcbgee_y.js";import"./stringFormatting-DlrrYr5c.js";import"./index-CKkGOe9Y.js";import"./iconBase-Camf5hdQ.js";import"./index-De8NS96r.js";import"./types-Bip6vBuB.js";import"./index.esm-BPk4HMCe.js";import"./useColorFormatConverter-DRgA6OW9.js";import"./index-Z_sL0BJA.js";import"./index-B8_ZgxeK.js";import"./IconWrapper-Crz7D_PQ.js";import"./theme-BhbXTZGn.js";import"./types-CWrQpGTw.js";import"./color-mode-Bz4Ky2-J.js";import"./icon-button-BkAtIiE4.js";import"./button-BI3BqqhQ.js";import"./attr-DhmmAXiK.js";import"./spinner-CjdqzGzL.js";import"./skeleton-BNyuG0YK.js";import"./stack-BOSnElZ-.js";import"./input-group-Da2qKWRj.js";import"./field-BYVj4opc.js";import"./create-slot-recipe-context-D7h7pEpv.js";import"./icon-uvWRSh9u.js";import"./use-field-context-DLoZTVk6.js";import"./create-context-BjALa8lX.js";import"./factory-z98hVOax.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-Ce9n8O8d.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-CqH7KbyH.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-EjKzCp7j.js";import"./index-DksNZ59n.js";import"./index-MptJ1gCZ.js";import"./use-locale-context-Ca1qzHYP.js";import"./menu-D0ImaSGs.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-BR2pMImU.js";import"./use-event-e5uGujqq.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new r.Error().stack;e&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[e]="5dfe2cd6-1b98-45e5-9aa6-47fd78866668",r._sentryDebugIdIdentifier="sentry-dbid-5dfe2cd6-1b98-45e5-9aa6-47fd78866668")}catch{}const Se={component:i},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne,currencyTwo:n.currencyTwo})}})}},t={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
