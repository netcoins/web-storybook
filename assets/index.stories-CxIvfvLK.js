import{j as b}from"./jsx-runtime-DE89ct2L.js";import{r as g}from"./index-BSoK-cuW.js";import{M as i}from"./index-Cbq8JvxE.js";import"./iframe-A-kSCrQ_.js";import"./index-D2hT60bT.js";import"./types-BTt4geaH.js";import"./color-mode-QG2vxL8s.js";import"./iconBase-BODke3et.js";import"./icon-button-DGINGaMk.js";import"./button-BsU2j4Du.js";import"./factory-Cwhf09e3.js";import"./create-recipe-context-n2l-9hwS.js";import"./attr-DhmmAXiK.js";import"./spinner-atKByhki.js";import"./skeleton-CK8f3M6c.js";import"./index-BYL_-8bI.js";import"./stack-BB50bpDl.js";import"./flex-C9BYWfbT.js";import"./icon-DwT9FmRv.js";import"./index-BxKCUVUC.js";import"./index-D8Uf0Wtk.js";import"./index-CpslmR3X.js";import"./index.esm-QqN31mq8.js";import"./index-DDEz90cW.js";import"./link-XhgJ9nkF.js";import"./types-DV4uY1-g.js";import"./index-Bl1VOBCS.js";import"./h-stack-DVfjZVwV.js";import"./field-DdC_K8hI.js";import"./create-slot-recipe-context-C-2NEEB_.js";import"./use-field-context-C_G7Geih.js";import"./create-context-CbCkEfFG.js";import"./factory-C3SLuETv.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-C2ourbWx.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-BCUuTKHx.js";import"./index-A0_ZoYCc.js";import"./index-CFNFaoTb.js";import"./use-locale-context-M64tuzvI.js";import"./use-event-D35mqSOz.js";import"./index-DwcGk5W2.js";import"./useColorFormatConverter-BsyhsqBB.js";import"./index-Bs_qAneJ.js";import"./ReactIconWrapper-D3WfP43i.js";import"./input-group-CX15XwNQ.js";import"./input-B4Uvo6EJ.js";import"./useTranslation-nyDNIWkE.js";import"./context-B4y0TlLK.js";import"./portal-BPzHip0G.js";import"./v-stack-BhPgHUec.js";import"./menu-CsvJ_pDE.js";import"./icons-DJObt8pr.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-BdN-siyb.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="0e21c934-7181-45be-9634-d0b706a73ddb",e._sentryDebugIdIdentifier="sentry-dbid-0e21c934-7181-45be-9634-d0b706a73ddb")}catch{}const we={component:i,tags:["pending"]},r={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: args => {
    const [selectedOptions, setSelectedOptions] = useState<Option<string | number>[]>([]);
    const handleSaveClick = (newSelectedOptions: Option<string | number>[]) => {
      setSelectedOptions(newSelectedOptions);
    };
    return <MultiSelectDropdown {...args} selectedOptions={selectedOptions} onSaveClick={handleSaveClick} setSelectedOptions={setSelectedOptions} />;
  },
  args: {
    options: [{
      value: 1,
      label: "Apple",
      desc: "Fruit"
    }, {
      value: 2,
      label: "Banana",
      desc: "Fruit"
    }, {
      value: 3,
      label: "Carrot",
      desc: "Vegetable"
    }, {
      value: 4,
      label: "Date",
      desc: "Fruit"
    }, {
      value: 5,
      label: "Eggplant",
      desc: "Vegetable"
    }],
    placeholder: "Select Produce"
  }
}`,...(c=(p=r.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var d,m,u;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: args => {
    const [selectedOptions, setSelectedOptions] = useState<Option<string | number>[]>([]);
    const handleSaveClick = (newSelectedOptions: Option<string | number>[]) => {
      setSelectedOptions(newSelectedOptions);
    };
    return <MultiSelectDropdown {...args} selectedOptions={selectedOptions} onSaveClick={handleSaveClick} setSelectedOptions={setSelectedOptions} />;
  },
  args: {
    search: true,
    options: [{
      value: 1,
      label: "Apple",
      desc: "Fruit"
    }, {
      value: 2,
      label: "Banana",
      desc: "Fruit"
    }, {
      value: 3,
      label: "Carrot",
      desc: "Vegetable"
    }, {
      value: 4,
      label: "Date",
      desc: "Fruit"
    }, {
      value: 5,
      label: "Eggplant",
      desc: "Vegetable"
    }],
    placeholder: "Select Produce"
  }
}`,...(u=(m=o.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};const ye=["Default","Search"];export{r as Default,o as Search,ye as __namedExportsOrder,we as default};
