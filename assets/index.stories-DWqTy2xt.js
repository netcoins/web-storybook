import{j as i}from"./jsx-runtime-B0sh_iru.js";import{r as p}from"./index-G9cfwprV.js";import{b as h,a as d}from"./index-UX3251tq.js";import{C as y}from"./index-VG5H43_O.js";import"./iframe-B_ToKTvH.js";import"./index-BR5uuIBa.js";import"./ada-DdEaAUc1.js";import"./btc-CNRURAO_.js";import"./eth-Rbed9pP_.js";import"./sol-DhXqqGh8.js";import"./index-DJia73tv.js";import"./create-recipe-context-B7ABnu1O.js";import"./factory-BXokE6sH.js";import"./index-DBsaqJTh.js";import"./flex-CIOfxUJN.js";import"./index-Peqp4Q3G.js";import"./useTranslation-CHoMShJU.js";import"./context-B7WiQVkU.js";import"./image-C5ATdAZ0.js";import"./index-IUR2BxiI.js";import"./iconBase--b2PfOw_.js";import"./use-breakpoint-w9ewMGbM.js";import"./use-callback-ref-s59tHFup.js";import"./button-RJLaNM7L.js";import"./attr-DhmmAXiK.js";import"./spinner-uKEuYLs-.js";import"./input-group-BgY89MMO.js";import"./input-CyDUvV-K.js";import"./factory-CwPxihZo.js";import"./index-DzMh4kgF.js";import"./use-field-context-Csx4yKNu.js";import"./create-context-DcvUN-tZ.js";import"./menu-oL_2XgtR.js";import"./create-slot-recipe-context-CfIS_3SW.js";import"./icons-CMiO7jXs.js";import"./create-split-props-1H4FxmAF.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-C1P-u-ki.js";import"./index-BLVBAjsL.js";import"./index-hADJIiZ5.js";import"./index-CGmJ3m8O.js";import"./index-Bxb31LdK.js";import"./use-event-DFr0-18c.js";import"./index-C3A7Sy7F.js";import"./index-pW82Y0Cx.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";import"./use-environment-context-DOQKRAVF.js";import"./use-locale-context-DX5qJL9j.js";import"./v-stack--7rEA_Tj.js";import"./stack-DkyCp2sB.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},o=new e.Error().stack;o&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[o]="eca91356-56e4-41c7-ac00-a7b69aaaee84",e._sentryDebugIdIdentifier="sentry-dbid-eca91356-56e4-41c7-ac00-a7b69aaaee84")}catch{}const a=[{value:"BTC",label:"Bitcoin",desc:"BTC"},{value:"ETH",label:"Ethereum",desc:"ETH"},{value:"SOL",label:"Solana",desc:"SOL"},{value:"ADA",label:"Cardano",desc:"ADA"},{value:"SHIB",label:"Shiba",desc:"SHIB"}],Te={component:h},n={render:e=>{const[o,s]=p.useState(a[0]);return i.jsx(h,{...e,selectedOption:o,setSelectedOption:s})},args:{search:!1,options:[{value:"BTC",label:"Bitcoin",desc:"BTC"},{value:"ETH",label:"Ethereum",desc:"ETH"},{value:"SOL",label:"Solana",desc:"SOL"},{value:"ADA",label:"Cardano",desc:"ADA"},{value:"SHIB",label:"Shiba",desc:"SHIB"}]}},r={render:()=>{const[e,o]=p.useState(a[0]),[s,g]=p.useState(""),l=s.trim().toLowerCase(),c=t=>l?t.filter(m=>m.label.toLowerCase().includes(l)||m.value.toString().toLowerCase().includes(l)):t,f=c(a.slice(0,2)),T=c(a.slice(2));return i.jsx(y,{search:!0,selectedOption:e,onSearchTermChange:g,categories:[{title:"My Holdings",children:f.map(t=>i.jsx(d,{option:t,onClick:()=>o(t),selected:(e==null?void 0:e.value)===t.value},t.value))},{title:"Coins Available to Convert",children:T.map(t=>i.jsx(d,{option:t,onClick:()=>o(t),selected:(e==null?void 0:e.value)===t.value},t.value))}]})}};var u,S,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
