import{j as b}from"./jsx-runtime-BxwPOpSH.js";import{r as S}from"./index-DUbQq-ge.js";import{M as i}from"./index-G64ivzzm.js";import"./iframe-DgTvBcVe.js";import"./index-C_5Ot6DZ.js";import"./types-Bip6vBuB.js";import"./color-mode-Bz4Ky2-J.js";import"./iconBase-Camf5hdQ.js";import"./icon-button-BkAtIiE4.js";import"./button-BI3BqqhQ.js";import"./factory-BYW7bb9O.js";import"./create-recipe-context-tH46JwfB.js";import"./attr-DhmmAXiK.js";import"./spinner-CjdqzGzL.js";import"./skeleton-BNyuG0YK.js";import"./index-Gedu3HAU.js";import"./stack-BOSnElZ-.js";import"./flex-DWN7P-LG.js";import"./icon-uvWRSh9u.js";import"./index-DZhvi2xk.js";import"./index-BpaoPbgs.js";import"./index-CeQDXlvk.js";import"./index.esm-BPk4HMCe.js";import"./index-CY9uR-J4.js";import"./link-DdjZbPPa.js";import"./types-CWrQpGTw.js";import"./index-CKkGOe9Y.js";import"./h-stack-CSRrE_Wy.js";import"./field-BYVj4opc.js";import"./create-slot-recipe-context-D7h7pEpv.js";import"./use-field-context-DLoZTVk6.js";import"./create-context-BjALa8lX.js";import"./factory-z98hVOax.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-Ce9n8O8d.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-EjKzCp7j.js";import"./index-DksNZ59n.js";import"./index-MptJ1gCZ.js";import"./use-locale-context-Ca1qzHYP.js";import"./use-event-e5uGujqq.js";import"./index-B1biKevQ.js";import"./useColorFormatConverter-DRgA6OW9.js";import"./index-Z_sL0BJA.js";import"./ReactIconWrapper-3jsx8iWX.js";import"./input-group-Da2qKWRj.js";import"./input-Zg9U3ub_.js";import"./useTranslation-WYxgrvQw.js";import"./context-D18Sjqmz.js";import"./portal-U9EGNamw.js";import"./v-stack-KfzyiKUQ.js";import"./menu-D0ImaSGs.js";import"./icons-CqH7KbyH.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-BR2pMImU.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="68924a07-5a23-4edc-b0b6-dd7c69feedcb",e._sentryDebugIdIdentifier="sentry-dbid-68924a07-5a23-4edc-b0b6-dd7c69feedcb")}catch{}const we={component:i},n={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(c=(p=n.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var d,m,u;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(u=(m=o.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};const ye=["Default","Search"];export{n as Default,o as Search,ye as __namedExportsOrder,we as default};
