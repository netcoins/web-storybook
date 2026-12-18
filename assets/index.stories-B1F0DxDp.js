import{j as l}from"./jsx-runtime-BxwPOpSH.js";import{r as c}from"./index-DUbQq-ge.js";import{O as r}from"./index-DeN1djZm.js";import"./iframe-DgTvBcVe.js";import{F as m}from"./flex-DWN7P-LG.js";import"./index-CKkGOe9Y.js";import"./iconBase-Camf5hdQ.js";import"./index-DZhvi2xk.js";import"./create-recipe-context-tH46JwfB.js";import"./factory-BYW7bb9O.js";import"./icon-uvWRSh9u.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="16fb1570-3975-4701-9e56-9e945b5b851d",e._sentryDebugIdIdentifier="sentry-dbid-16fb1570-3975-4701-9e56-9e945b5b851d")}catch{}const D={component:r},o={render:()=>{const[e,t]=c.useState(null),p=[{label:"Option A",value:"a",desc:"This is option A"},{label:"Option B",value:"b",desc:"This is option B"}],d=n=>{t(u=>u===n.value?null:n.value)};return l.jsx(m,{width:"100%",maxWidth:"300px",direction:"column",gap:2,children:p.map(n=>l.jsx(r,{option:n,isChecked:e===n.value,onToggle:()=>d(n)},n.value))})}};var s,i,a;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const [selectedValue, setSelectedValue] = useState<string | null>(null);
    const options = [{
      label: "Option A",
      value: "a",
      desc: "This is option A"
    }, {
      label: "Option B",
      value: "b",
      desc: "This is option B"
    }];
    const handleToggle = (option: {
      value: string;
    }) => {
      setSelectedValue(prev => prev === option.value ? null : option.value);
    };
    return <Flex width="100%" maxWidth="300px" direction="column" gap={2}>
                {options.map(option => <OptionCheck key={option.value} option={option} isChecked={selectedValue === option.value} onToggle={() => handleToggle(option)} />)}
            </Flex>;
  }
}`,...(a=(i=o.parameters)==null?void 0:i.docs)==null?void 0:a.source}}};const S=["Default"];export{o as Default,S as __namedExportsOrder,D as default};
