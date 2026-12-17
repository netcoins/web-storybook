import{j as b}from"./jsx-runtime-B0sh_iru.js";import{r as S}from"./index-G9cfwprV.js";import{M as i}from"./index-CorZ9kDE.js";import"./iframe-B_ToKTvH.js";import"./index-BD5l1_tx.js";import"./types-ClgDVNRT.js";import"./color-mode-DMnHw5HD.js";import"./iconBase--b2PfOw_.js";import"./icon-button-D37OOUqV.js";import"./button-RJLaNM7L.js";import"./factory-BXokE6sH.js";import"./create-recipe-context-B7ABnu1O.js";import"./attr-DhmmAXiK.js";import"./spinner-uKEuYLs-.js";import"./skeleton-BQQUV5N0.js";import"./index-DBsaqJTh.js";import"./stack-DkyCp2sB.js";import"./flex-CIOfxUJN.js";import"./icon-YuUZonvS.js";import"./index-Peqp4Q3G.js";import"./index-DCpBnCwQ.js";import"./index-BuEPUIWG.js";import"./index.esm-Bt8EtAhM.js";import"./index-B7iKDCE2.js";import"./link-BE4K4DEm.js";import"./types-DG4eJ34m.js";import"./index-IUR2BxiI.js";import"./h-stack-2Z3Wg4Mh.js";import"./field-DofIfqFQ.js";import"./create-slot-recipe-context-CfIS_3SW.js";import"./use-field-context-Csx4yKNu.js";import"./create-context-DcvUN-tZ.js";import"./factory-CwPxihZo.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-DOQKRAVF.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-hADJIiZ5.js";import"./index-CGmJ3m8O.js";import"./index-Bxb31LdK.js";import"./use-locale-context-DX5qJL9j.js";import"./use-event-DFr0-18c.js";import"./index-COGZN7ge.js";import"./useColorFormatConverter-ZxT_WZD6.js";import"./index-Caprs6cu.js";import"./ReactIconWrapper-B3KLZZJB.js";import"./input-group-BgY89MMO.js";import"./input-CyDUvV-K.js";import"./useTranslation-CHoMShJU.js";import"./context-B7WiQVkU.js";import"./portal-C_GhYU8W.js";import"./v-stack--7rEA_Tj.js";import"./menu-oL_2XgtR.js";import"./icons-CMiO7jXs.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-C1P-u-ki.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="68924a07-5a23-4edc-b0b6-dd7c69feedcb",e._sentryDebugIdIdentifier="sentry-dbid-68924a07-5a23-4edc-b0b6-dd7c69feedcb")}catch{}const we={component:i},n={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
