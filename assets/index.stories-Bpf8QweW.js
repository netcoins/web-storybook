import{j as d}from"./jsx-runtime-B0sh_iru.js";import{r as b}from"./index-G9cfwprV.js";import{C as i}from"./index-D3G7RGL6.js";import{D as g}from"./decimal-C6g1TQWS.js";import"./iframe-B_ToKTvH.js";import"./index-DrxIvpw0.js";import"./index-DJfYxtRW.js";import"./index-DBsaqJTh.js";import"./factory-BXokE6sH.js";import"./index-Peqp4Q3G.js";import"./create-recipe-context-B7ABnu1O.js";import"./flex-CIOfxUJN.js";import"./numericalFormatting-DWO2CBoD.js";import"./stringFormatting-DCFbmVKb.js";import"./index-IUR2BxiI.js";import"./iconBase--b2PfOw_.js";import"./index-DeT_J006.js";import"./types-ClgDVNRT.js";import"./index.esm-Bt8EtAhM.js";import"./useColorFormatConverter-ZxT_WZD6.js";import"./index-Caprs6cu.js";import"./index-BbLJy_2M.js";import"./IconWrapper-CfUDRo5F.js";import"./theme-BhbXTZGn.js";import"./types-DG4eJ34m.js";import"./color-mode-DMnHw5HD.js";import"./icon-button-D37OOUqV.js";import"./button-RJLaNM7L.js";import"./attr-DhmmAXiK.js";import"./spinner-uKEuYLs-.js";import"./skeleton-BQQUV5N0.js";import"./stack-DkyCp2sB.js";import"./input-group-BgY89MMO.js";import"./field-DofIfqFQ.js";import"./create-slot-recipe-context-CfIS_3SW.js";import"./icon-YuUZonvS.js";import"./use-field-context-Csx4yKNu.js";import"./create-context-DcvUN-tZ.js";import"./factory-CwPxihZo.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-DOQKRAVF.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./icons-CMiO7jXs.js";import"./index-Bn_AFYQC.js";import"./index-BLVBAjsL.js";import"./index-hADJIiZ5.js";import"./index-CGmJ3m8O.js";import"./index-Bxb31LdK.js";import"./use-locale-context-DX5qJL9j.js";import"./menu-oL_2XgtR.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-C1P-u-ki.js";import"./use-event-DFr0-18c.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new r.Error().stack;e&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[e]="5dfe2cd6-1b98-45e5-9aa6-47fd78866668",r._sentryDebugIdIdentifier="sentry-dbid-5dfe2cd6-1b98-45e5-9aa6-47fd78866668")}catch{}const Se={component:i},c={args:{mode:"dual",currencies:[{symbol:"BTC",precision:"8"},{symbol:"USD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},exchangeRate:1e4,label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:"",currencyTwo:""});return d.jsx(i,{mode:"dual",currencies:e.currencies,balance:e.balance,exchangeRate:e.exchangeRate,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne,currencyTwo:n.currencyTwo})}})}},t={args:{mode:"single",currencies:[{symbol:"CAD",precision:"2"}],balance:{quantity:new g(100),focus:"currencyOne"},label:"Label"},render:function(e){const[o,a]=b.useState({currencyOne:""});return d.jsx(i,{mode:"single",currencies:e.currencies,balance:e.balance,label:e.label,value:o,onTextChange:n=>{a({currencyOne:n.currencyOne})}})}};var s,u,l;c.parameters={...c.parameters,docs:{...(s=c.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
