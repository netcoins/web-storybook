import{j as b}from"./jsx-runtime-BMCJ40xb.js";import{r as S}from"./index-RjP37nKy.js";import{M as i}from"./index-C0G4v8T3.js";import"./iframe-DIByjGQx.js";import"./index-DlP-GmgV.js";import"./types-fuTuPdX6.js";import"./color-mode-yRO9pdFz.js";import"./iconBase-BFL2lXdW.js";import"./icon-button-BrEEHNTc.js";import"./button-C8m2nide.js";import"./factory-DVFOPplt.js";import"./create-recipe-context-BVEySvie.js";import"./attr-DhmmAXiK.js";import"./spinner-sxbGC5TI.js";import"./skeleton-BgWbpJOK.js";import"./index-Bt-5d5qn.js";import"./stack-YSPo0eLa.js";import"./flex-CW9YGnCx.js";import"./icon-DT4wePiZ.js";import"./index-C-fPo66P.js";import"./index-B8ynsrB9.js";import"./index-oaBsjazW.js";import"./index.esm-D1sOdYsB.js";import"./index-CT5lmffo.js";import"./link-CH1fMGhw.js";import"./types-CwTN5RUz.js";import"./index-62vTr3io.js";import"./h-stack-BtsdiNol.js";import"./field-BpzTnLJZ.js";import"./create-slot-recipe-context-MzKi3YGA.js";import"./use-field-context-DJqwjo4u.js";import"./create-context-CMFRJhcz.js";import"./factory-En-QsK-l.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-CKIVAf-s.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-DT8QRpIn.js";import"./index-DoXY_x8t.js";import"./index-nqgJwgS2.js";import"./use-locale-context-Bh9pw3p-.js";import"./use-event-BdLaP4Ew.js";import"./index-DSj4h9Yz.js";import"./useColorFormatConverter-8zoOyyWf.js";import"./index-CfwhUT3F.js";import"./ReactIconWrapper-Ccru6Km1.js";import"./input-group-D65fDyG-.js";import"./input-BzEHBnlB.js";import"./useTranslation-Clj_7zN9.js";import"./context-DlFVT7KR.js";import"./portal-bBgSR1Qs.js";import"./v-stack-Bn44mmBH.js";import"./menu-Bo62QHvw.js";import"./icons-C_nIZ99r.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-C1TDWoIW.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="68924a07-5a23-4edc-b0b6-dd7c69feedcb",e._sentryDebugIdIdentifier="sentry-dbid-68924a07-5a23-4edc-b0b6-dd7c69feedcb")}catch{}const we={component:i},n={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
