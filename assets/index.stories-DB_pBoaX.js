import{j as i}from"./jsx-runtime-CEQw7mGi.js";import{r as p}from"./index-DrNhQEAp.js";import{b as h,a as d}from"./index-B7kZ-ADk.js";import{C as y}from"./index-BbegWprZ.js";import"./iframe-DNQyViO2.js";import"./index-Bx5aITcI.js";import"./ada-DdEaAUc1.js";import"./btc-CNRURAO_.js";import"./eth-Rbed9pP_.js";import"./sol-DhXqqGh8.js";import"./index-mWdgtBNg.js";import"./create-recipe-context-BKpP2gQ3.js";import"./factory-BSuHl_pS.js";import"./index-cdpnO1ZA.js";import"./flex-DLgZDL5G.js";import"./index-Ao7leT49.js";import"./useTranslation-dVVcwJGf.js";import"./context-B_-4LYEb.js";import"./image-Ds7969Ck.js";import"./index-BY5G6NTK.js";import"./iconBase-DcbL1bRk.js";import"./use-breakpoint-ClVtzFwv.js";import"./use-callback-ref-Co1b9SSd.js";import"./button-1AgFFJPq.js";import"./attr-DhmmAXiK.js";import"./spinner-CwOqL5qM.js";import"./input-group-Bx5ZSep3.js";import"./input-VbCtA2wf.js";import"./factory-D-uncBbx.js";import"./index-DzMh4kgF.js";import"./use-field-context-BNpksWfQ.js";import"./create-context-ChJuzsIt.js";import"./menu-GWMIRUh-.js";import"./create-slot-recipe-context-CGNeq7WV.js";import"./icons-kIbWLJpa.js";import"./create-split-props-1H4FxmAF.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-DZjwc-wq.js";import"./index-BLVBAjsL.js";import"./index-DY_Mf5IE.js";import"./index-Df8fUS_H.js";import"./index-iHEy07N0.js";import"./use-event-DlYHkpUR.js";import"./index-C3A7Sy7F.js";import"./index-pW82Y0Cx.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";import"./use-environment-context-BvA_4mQI.js";import"./use-locale-context-0dR0q8KD.js";import"./v-stack-hvrhgLu9.js";import"./stack-DWcDmRcR.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},o=new e.Error().stack;o&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[o]="eca91356-56e4-41c7-ac00-a7b69aaaee84",e._sentryDebugIdIdentifier="sentry-dbid-eca91356-56e4-41c7-ac00-a7b69aaaee84")}catch{}const a=[{value:"BTC",label:"Bitcoin",desc:"BTC"},{value:"ETH",label:"Ethereum",desc:"ETH"},{value:"SOL",label:"Solana",desc:"SOL"},{value:"ADA",label:"Cardano",desc:"ADA"},{value:"SHIB",label:"Shiba",desc:"SHIB"}],Te={component:h},n={render:e=>{const[o,s]=p.useState(a[0]);return i.jsx(h,{...e,selectedOption:o,setSelectedOption:s})},args:{search:!1,options:[{value:"BTC",label:"Bitcoin",desc:"BTC"},{value:"ETH",label:"Ethereum",desc:"ETH"},{value:"SOL",label:"Solana",desc:"SOL"},{value:"ADA",label:"Cardano",desc:"ADA"},{value:"SHIB",label:"Shiba",desc:"SHIB"}]}},r={render:()=>{const[e,o]=p.useState(a[0]),[s,g]=p.useState(""),l=s.trim().toLowerCase(),c=t=>l?t.filter(m=>m.label.toLowerCase().includes(l)||m.value.toString().toLowerCase().includes(l)):t,f=c(a.slice(0,2)),T=c(a.slice(2));return i.jsx(y,{search:!0,selectedOption:e,onSearchTermChange:g,categories:[{title:"My Holdings",children:f.map(t=>i.jsx(d,{option:t,onClick:()=>o(t),selected:(e==null?void 0:e.value)===t.value},t.value))},{title:"Coins Available to Convert",children:T.map(t=>i.jsx(d,{option:t,onClick:()=>o(t),selected:(e==null?void 0:e.value)===t.value},t.value))}]})}};var u,S,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => {
    const [selectedOption, setSelectedOption] = useState<Option<string | number>>(options[0]);
    return <CoinSelect {...args} selectedOption={selectedOption} setSelectedOption={setSelectedOption} />;
  },
  args: {
    search: false,
    options: [{
      value: "BTC",
      label: "Bitcoin",
      desc: "BTC"
    }, {
      value: "ETH",
      label: "Ethereum",
      desc: "ETH"
    }, {
      value: "SOL",
      label: "Solana",
      desc: "SOL"
    }, {
      value: "ADA",
      label: "Cardano",
      desc: "ADA"
    }, {
      value: "SHIB",
      label: "Shiba",
      desc: "SHIB"
    }]
  }
}`,...(b=(S=n.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var C,v,O;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => {
    const [selectedOption, setSelectedOption] = useState<Option<string | number>>(options[0]);
    const [searchTerm, setSearchTerm] = useState("");
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();
    const filterOptions = (items: typeof options) => {
      if (!normalizedSearchTerm) return items;
      return items.filter(option => option.label.toLowerCase().includes(normalizedSearchTerm) || option.value.toString().toLowerCase().includes(normalizedSearchTerm));
    };
    const holdingsOptions = filterOptions(options.slice(0, 2));
    const availableOptions = filterOptions(options.slice(2));
    return <CategorizedCoinSelect search selectedOption={selectedOption} onSearchTermChange={setSearchTerm} categories={[{
      title: "My Holdings",
      children: holdingsOptions.map(option => <CoinOption key={option.value} option={option} onClick={() => setSelectedOption(option)} selected={selectedOption?.value === option.value} />)
    }, {
      title: "Coins Available to Convert",
      children: availableOptions.map(option => <CoinOption key={option.value} option={option} onClick={() => setSelectedOption(option)} selected={selectedOption?.value === option.value} />)
    }]} />;
  }
}`,...(O=(v=r.parameters)==null?void 0:v.docs)==null?void 0:O.source}}};const ye=["Default","Categorized"];export{r as Categorized,n as Default,ye as __namedExportsOrder,Te as default};
