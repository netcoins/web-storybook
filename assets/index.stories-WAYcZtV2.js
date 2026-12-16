import{j as b}from"./jsx-runtime-Dq3k8IFx.js";import{r as g}from"./index-C6uGG4Sy.js";import{M as i}from"./index-CCi1xLmb.js";import"./iframe-DECdxhdP.js";import"./index-CeR0YaOY.js";import"./types-rQkCpiRP.js";import"./color-mode-BkRpTkJz.js";import"./iconBase-kxDvk9Xx.js";import"./icon-button-GUBY277I.js";import"./button-fFp8SnS_.js";import"./factory-CPSeDJrX.js";import"./create-recipe-context-CL8JRwhE.js";import"./attr-DhmmAXiK.js";import"./spinner-rJLRIimf.js";import"./skeleton-Dc7LNh38.js";import"./index-BnpfvGaT.js";import"./stack-DfstqX_C.js";import"./flex-WWxQuYU-.js";import"./icon-xbnP-b_f.js";import"./index-C3KNXUF5.js";import"./index-atqTjlua.js";import"./index-CRvNDdLd.js";import"./index.esm-Cql0iVcy.js";import"./index-DLpq3HMO.js";import"./link-Cys_nzEf.js";import"./types-D-2BOJVs.js";import"./index-Bt8LHVvA.js";import"./h-stack-BzoGZLsM.js";import"./field-BGzmUJ4R.js";import"./create-slot-recipe-context-C-HAMd6v.js";import"./use-field-context-BuV1Xp8W.js";import"./create-context-BIWvBYuS.js";import"./factory-Q11Pn6g3.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-DkHz9qJH.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-Cc4T_VHA.js";import"./index-DJLhQvSy.js";import"./index-DRA2aJ3V.js";import"./use-locale-context-C7fc4D40.js";import"./use-event-rkvz7abX.js";import"./index-BEAm93Cr.js";import"./useColorFormatConverter-DWZdduFn.js";import"./index-7cAbvKLR.js";import"./ReactIconWrapper-Ct7jiNsd.js";import"./input-group-CWGrQd8r.js";import"./input-Cb_KaRvE.js";import"./useTranslation-Cyqv6WVb.js";import"./context-D1iHvFdj.js";import"./portal-B8rsPK5_.js";import"./v-stack-CVgychee.js";import"./menu-Cj-SaNND.js";import"./icons-B0V0xoo4.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-DvUa-HSm.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="0e21c934-7181-45be-9634-d0b706a73ddb",e._sentryDebugIdIdentifier="sentry-dbid-0e21c934-7181-45be-9634-d0b706a73ddb")}catch{}const we={component:i,tags:["pending"]},r={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
