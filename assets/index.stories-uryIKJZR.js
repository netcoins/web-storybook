import{j as b}from"./jsx-runtime-x1Tytal3.js";import{r as g}from"./index-D8l8AF4x.js";import{M as i}from"./index-D3PDdTsy.js";import"./iframe-0ASAsA2L.js";import"./index-BeKe-wLF.js";import"./types-CtVMzBc3.js";import"./color-mode-DqO6dwXU.js";import"./iconBase-Bycpa1Rk.js";import"./icon-button-C4q7EaFS.js";import"./button-D9-dCzpz.js";import"./factory-BV-Ek1Zz.js";import"./create-recipe-context-DIyWLuUo.js";import"./attr-DhmmAXiK.js";import"./spinner-DTVgMgbR.js";import"./skeleton-D8gY-vqJ.js";import"./index-t6XD91iF.js";import"./stack-BlnnNJbU.js";import"./flex-BGzDNhQO.js";import"./icon-DbpSHZxh.js";import"./index-CPBUSk2w.js";import"./index-D-3sO-n9.js";import"./index-aRSM9pIa.js";import"./index.esm-BNBhHbjq.js";import"./index-LMHr6BVj.js";import"./link-CmkuVi8o.js";import"./types-CxNk5V05.js";import"./index-D60mNFrR.js";import"./h-stack--w1Be_DI.js";import"./field-DFcFz8sZ.js";import"./create-slot-recipe-context-CkcmP-Cr.js";import"./use-field-context-CEG3sttS.js";import"./create-context-CgLVKD3O.js";import"./factory-Dfyd1GpN.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-BvOxrbHj.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-CWkPubvi.js";import"./index-CwbZskf9.js";import"./index-C4g-xn2z.js";import"./use-locale-context-C0SdUeXO.js";import"./use-event-BrpeQXKc.js";import"./index-B2cbD40y.js";import"./useColorFormatConverter-BDzGm6n0.js";import"./index-DLq4S3Dv.js";import"./ReactIconWrapper-Dfx8rmVS.js";import"./input-group-C5aSiG_q.js";import"./input-DM9r4peg.js";import"./useTranslation-blX-Amxe.js";import"./context-DSkpa7_F.js";import"./portal-BgiD9Hcm.js";import"./v-stack-D0intBv_.js";import"./menu-CUKjNrxr.js";import"./icons-B7o1aRxR.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-CRuMZz1U.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="0e21c934-7181-45be-9634-d0b706a73ddb",e._sentryDebugIdIdentifier="sentry-dbid-0e21c934-7181-45be-9634-d0b706a73ddb")}catch{}const we={component:i,tags:["pending"]},r={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
