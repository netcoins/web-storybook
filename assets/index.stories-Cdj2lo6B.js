import{j as b}from"./jsx-runtime-CEQw7mGi.js";import{r as S}from"./index-DrNhQEAp.js";import{M as i}from"./index-EUdcthK8.js";import"./iframe-DNQyViO2.js";import"./index-B6nC5AeZ.js";import"./types-B6tZWeW2.js";import"./color-mode-BASxgGuw.js";import"./iconBase-DcbL1bRk.js";import"./icon-button-6Ky9XGkW.js";import"./button-1AgFFJPq.js";import"./factory-BSuHl_pS.js";import"./create-recipe-context-BKpP2gQ3.js";import"./attr-DhmmAXiK.js";import"./spinner-CwOqL5qM.js";import"./skeleton-B6ROz8aN.js";import"./index-cdpnO1ZA.js";import"./stack-DWcDmRcR.js";import"./flex-DLgZDL5G.js";import"./icon-D3fq4OiZ.js";import"./index-Ao7leT49.js";import"./index-6k5biWIj.js";import"./index-ByWV44NS.js";import"./index.esm-DQly9C8v.js";import"./index-BZKSrRkn.js";import"./link-B2yLCZfz.js";import"./types-CzugXkrh.js";import"./index-BY5G6NTK.js";import"./h-stack-CnSfGB0F.js";import"./field-BM3CHjH-.js";import"./create-slot-recipe-context-CGNeq7WV.js";import"./use-field-context-BNpksWfQ.js";import"./create-context-ChJuzsIt.js";import"./factory-D-uncBbx.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-BvA_4mQI.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-DY_Mf5IE.js";import"./index-Df8fUS_H.js";import"./index-iHEy07N0.js";import"./use-locale-context-0dR0q8KD.js";import"./use-event-DlYHkpUR.js";import"./index-BXfKyLUu.js";import"./useColorFormatConverter-UNXHbzTY.js";import"./index-BzhlnWli.js";import"./ReactIconWrapper-DXOK_Gdl.js";import"./input-group-Bx5ZSep3.js";import"./input-VbCtA2wf.js";import"./useTranslation-dVVcwJGf.js";import"./context-B_-4LYEb.js";import"./portal-DQbgn46Z.js";import"./v-stack-hvrhgLu9.js";import"./menu-GWMIRUh-.js";import"./icons-kIbWLJpa.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-DZjwc-wq.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="68924a07-5a23-4edc-b0b6-dd7c69feedcb",e._sentryDebugIdIdentifier="sentry-dbid-68924a07-5a23-4edc-b0b6-dd7c69feedcb")}catch{}const we={component:i},n={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
