import{j as b}from"./jsx-runtime-BuUsmdv7.js";import{r as g}from"./index-BuCp0zXg.js";import{M as i}from"./index-789lH1V-.js";import"./iframe-D5rU0EJ4.js";import"./index-DObB-4Cp.js";import"./types-aqA3Dao8.js";import"./color-mode-CfUf8OFF.js";import"./iconBase-DbMJ2192.js";import"./icon-button-DOmISv7_.js";import"./button-BYvlMyIx.js";import"./factory-BNecexYy.js";import"./create-recipe-context-RNByVXIN.js";import"./attr-DhmmAXiK.js";import"./spinner-C58LLFwZ.js";import"./skeleton-4XqFfe2B.js";import"./index-Cl0WHJci.js";import"./stack-B9UxDu_J.js";import"./flex-Cp7ngv5Y.js";import"./icon-CUzGZPZU.js";import"./index-FiyX4M3V.js";import"./index-GD0919JA.js";import"./index-Tu6p9PRm.js";import"./index.esm-CDs_F_a_.js";import"./index-DajYJzw-.js";import"./link-CfIvlaz3.js";import"./types-Dv6444xy.js";import"./index-BjHXkTdO.js";import"./h-stack-DaoPjASN.js";import"./field-CJWRiisE.js";import"./create-slot-recipe-context-DsJ-VtDJ.js";import"./use-field-context-88QDqd1X.js";import"./create-context-DtCI7LG3.js";import"./factory-CUk3VBOr.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-DYwyhCuX.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-5_PGpCEF.js";import"./index-DvocUzff.js";import"./index-DWwiHAiA.js";import"./use-locale-context-IjANhFEl.js";import"./use-event-DM44zrDU.js";import"./index-DEFr1lo-.js";import"./useColorFormatConverter-xoGaEatl.js";import"./index-w-IAxHo0.js";import"./ReactIconWrapper-ByAK1Zzw.js";import"./input-group-B_y6jFjG.js";import"./input-D0q9kJgJ.js";import"./useTranslation-1EP5VPkj.js";import"./context-CDtLaHno.js";import"./portal-INUEZk0e.js";import"./v-stack-BPvGorN-.js";import"./menu-D_GzvLDF.js";import"./icons-B9D4my3B.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-a7ibia-p.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="0e21c934-7181-45be-9634-d0b706a73ddb",e._sentryDebugIdIdentifier="sentry-dbid-0e21c934-7181-45be-9634-d0b706a73ddb")}catch{}const we={component:i,tags:["pending"]},r={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
