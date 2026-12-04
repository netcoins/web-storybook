import{j as b}from"./jsx-runtime-B3efmJMk.js";import{r as g}from"./index-BZnF4b4T.js";import{M as i}from"./index-CX7UwPkK.js";import"./iframe-BvVFw0VT.js";import"./index-BrfpfLyT.js";import"./types-BFApEsge.js";import"./color-mode-BGBDTeZY.js";import"./iconBase-DFS6W_9v.js";import"./icon-button-BDPKi3W_.js";import"./button-fuf6cQ33.js";import"./factory-CgHgmzqS.js";import"./create-recipe-context-jdMDA3lw.js";import"./attr-DhmmAXiK.js";import"./spinner-BB3s1rmo.js";import"./skeleton-CSQ1JPh2.js";import"./index-CpDrbSst.js";import"./stack-D00cstP1.js";import"./flex-BGR_g8Fw.js";import"./icon-Bx4Qdi-F.js";import"./index-RtgzYxYQ.js";import"./index-C0nogjI5.js";import"./index-BeGRjxxs.js";import"./index.esm-BzGaT8kZ.js";import"./index-Bp84OVYs.js";import"./link-DMIg_-8p.js";import"./types-6OWVJWAg.js";import"./index-q6ni8JcK.js";import"./h-stack-DsD0J1RX.js";import"./field-rGZPetbE.js";import"./create-slot-recipe-context-Bmu7EpoG.js";import"./use-field-context-C-Rvhbto.js";import"./create-context-J1lWTQS4.js";import"./factory-DmiqZTfn.js";import"./index-DzMh4kgF.js";import"./create-split-props-1H4FxmAF.js";import"./use-environment-context-FzcxlW3K.js";import"./field.anatomy-BNAWhYI-.js";import"./index-pW82Y0Cx.js";import"./checkbox.anatomy-C7_scmHz.js";import"./index-BLVBAjsL.js";import"./index-B2g7r47g.js";import"./index-DwwC8aHv.js";import"./index-pQvMaVf5.js";import"./use-locale-context-CxJK0Mgz.js";import"./use-event-DiN3gKKj.js";import"./index-D67sly4N.js";import"./useColorFormatConverter-BxSSMkz-.js";import"./index-Bc84n_yB.js";import"./ReactIconWrapper-C7xvr3ZD.js";import"./input-group-C4MMEApC.js";import"./input-BgjoDblW.js";import"./useTranslation-BDBRQhV-.js";import"./context-B6NKHY6v.js";import"./portal-B-t0lpFy.js";import"./v-stack-CQnD9z8Q.js";import"./menu-BeI9gzmK.js";import"./icons-IQbsS0T5.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-CMJSuQFN.js";import"./index-C3A7Sy7F.js";import"./index-CgD3MbxH.js";import"./floating-ui.utils.dom-CngQ6us8.js";import"./index-CAjd0yKu.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="0e21c934-7181-45be-9634-d0b706a73ddb",e._sentryDebugIdIdentifier="sentry-dbid-0e21c934-7181-45be-9634-d0b706a73ddb")}catch{}const we={component:i,tags:["pending"]},r={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}},o={render:e=>{const[t,n]=g.useState([]),l=a=>{n(a)};return b.jsx(i,{...e,selectedOptions:t,onSaveClick:l,setSelectedOptions:n})},args:{search:!0,options:[{value:1,label:"Apple",desc:"Fruit"},{value:2,label:"Banana",desc:"Fruit"},{value:3,label:"Carrot",desc:"Vegetable"},{value:4,label:"Date",desc:"Fruit"},{value:5,label:"Eggplant",desc:"Vegetable"}],placeholder:"Select Produce"}};var s,p,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
