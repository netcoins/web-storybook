import{j as b}from"./jsx-runtime-tKJSBPf6.js";import{r as S}from"./index-HigtaQTR.js";import{M as i}from"./index-DVtfQIny.js";import"./iframe-DOryLiCV.js";import"./index-BdnCndpI.js";import"./types-C60E1Aw6.js";import"./color-mode-DXLW4pW4.js";import"./iconBase-DvcpcSrn.js";import"./icon-button-BoVLJ3bO.js";import"./button-hvu8P_Tf.js";import"./factory-Fz8a4ae9.js";import"./create-recipe-context-R334ZgfS.js";import"./attr-DhmmAXiK.js";import"./spinner-CtVWDDnp.js";import"./skeleton-C6euhc4R.js";import"./index-B40-U7jk.js";import"./stack-CUEc_HVX.js";import"./flex-CoOjiDVk.js";import"./icon-DBoSq1gJ.js";import"./index-DkYfXc0y.js";import"./index-GPHsQ2qM.js";import"./index-r5k8lEyi.js";import"./index.esm-C_ZE9sp5.js";import"./index-BoTjNUXg.js";import"./link-CxfbSxc4.js";import"./types-7HO76V7D.js";import"./index-Biqj68eo.js";import"./h-stack-DmXNFvFT.js";import"./field-CSQqDlmH.js";import"./create-slot-recipe-context-DXfy0wFS.js";import"./use-field-context-YIDoPIP1.js";import"./create-context-C6Oc0sX7.js";import"./factory-BYtetPkg.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-h9zxVN1G.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-u3mNxEVI.js";import"./index-6zXJb83q.js";import"./index-B2f4Anca.js";import"./use-locale-context-DbUXT9L2.js";import"./use-event-BhMCMvK2.js";import"./index-DyGqC5BG.js";import"./useColorFormatConverter-BzbX8Dzi.js";import"./index-CyJfPl0i.js";import"./ReactIconWrapper-DpZTqPx-.js";import"./input-group-CabDrx14.js";import"./input-BOhdU32X.js";import"./useTranslation-CsSNlCVG.js";import"./context-BY61x3Bf.js";import"./portal-BqKbQ6Ne.js";import"./v-stack-CiLoDaQk.js";import"./menu-DAjKHt_r.js";import"./icons-DMWn4b8u.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-DQHQEpRP.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="68924a07-5a23-4edc-b0b6-dd7c69feedcb",e._sentryDebugIdIdentifier="sentry-dbid-68924a07-5a23-4edc-b0b6-dd7c69feedcb")}catch{}const we={component:i},n={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,r]=S.useState([]),l=a=>{r(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:r})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
