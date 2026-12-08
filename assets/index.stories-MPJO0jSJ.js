import{j as b}from"./jsx-runtime-DYNtLC5A.js";import{r as g}from"./index-CD4pz8BS.js";import{M as i}from"./index-Decya4Pk.js";import"./iframe-C9CzEnNv.js";import"./index-BCaSrBuP.js";import"./types-DtXJ66gM.js";import"./color-mode-gIst0UYv.js";import"./iconBase-BWFw4UgR.js";import"./icon-button-BIpqkxLl.js";import"./button-DTe6kVAV.js";import"./factory-rUWR5bEM.js";import"./create-recipe-context-Dpp7Z_gM.js";import"./attr-DhmmAXiK.js";import"./spinner-BW3qn1OD.js";import"./skeleton-D8uHd2Au.js";import"./index-izee3eU9.js";import"./stack-DhKTtImV.js";import"./flex-Bre8uMFf.js";import"./icon-BtZBFd13.js";import"./index-BX9I0oC6.js";import"./index-CiuITsYT.js";import"./index-C6YHFaHG.js";import"./index.esm-X4b6spTF.js";import"./index-B3wB-9Ds.js";import"./link-LIgeV0Fu.js";import"./types-CckQzoAI.js";import"./index-C0kmF-1Z.js";import"./h-stack-ssLAfwjj.js";import"./field-CtynKGQc.js";import"./create-slot-recipe-context-CeC_FwMf.js";import"./use-field-context-BIJVs_ha.js";import"./create-context-pwVCHts7.js";import"./factory-DgnI2suz.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-ClOfl9_b.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-BixlLgSu.js";import"./index-DU9ceGwp.js";import"./index-Cvs3lB-r.js";import"./use-locale-context-BGlsqkzF.js";import"./use-event-gyQDppTY.js";import"./index-BM6CCeYv.js";import"./useColorFormatConverter-s4YguMY1.js";import"./index-Cl8Px06h.js";import"./ReactIconWrapper-BVztO45H.js";import"./input-group-B9aIb1ne.js";import"./input-CM3lCsNw.js";import"./useTranslation-jnrnuvpu.js";import"./context-C6LFLs6A.js";import"./portal-YSQboKnB.js";import"./v-stack-DO5zfB_-.js";import"./menu-DfTZ0Dgf.js";import"./icons-BDhGbPN1.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-vfJczWqn.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="0e21c934-7181-45be-9634-d0b706a73ddb",e._sentryDebugIdIdentifier="sentry-dbid-0e21c934-7181-45be-9634-d0b706a73ddb")}catch{}const we={component:i,tags:["pending"]},r={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
