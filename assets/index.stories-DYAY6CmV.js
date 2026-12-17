import{j as i}from"./jsx-runtime-B0sh_iru.js";import{T as j,t as p}from"./index-F3aeUJF6.js";import{r as c}from"./index-G9cfwprV.js";import"./iframe-B_ToKTvH.js";import{F as a}from"./flex-CIOfxUJN.js";import"./portal-C_GhYU8W.js";import"./index-DzMh4kgF.js";import"./index-CGmJ3m8O.js";import"./index-Bxb31LdK.js";import"./use-environment-context-DOQKRAVF.js";import"./create-context-DcvUN-tZ.js";import"./create-slot-recipe-context-CfIS_3SW.js";import"./factory-BXokE6sH.js";import"./create-recipe-context-B7ABnu1O.js";import"./icons-CMiO7jXs.js";import"./index-hADJIiZ5.js";import"./index-BLVBAjsL.js";import"./index-pW82Y0Cx.js";import"./index-CAjd0yKu.js";import"./use-locale-context-DX5qJL9j.js";import"./factory-CwPxihZo.js";import"./spinner-uKEuYLs-.js";import"./stack-DkyCp2sB.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new e.Error().stack;r&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[r]="88ffa17c-f172-45b6-9fbe-0e0f29dc8b06",e._sentryDebugIdIdentifier="sentry-dbid-88ffa17c-f172-45b6-9fbe-0e0f29dc8b06")}catch{}const Y={component:j},f=(e,r,I,F)=>{const m=crypto.randomUUID();p.create({id:m,type:e,title:r,description:I,closable:!0,onStatusChange:({status:S})=>{S==="unmounted"&&p.dismiss(m)}})},t={render:()=>(c.useEffect(()=>{f("success","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},s={render:()=>(c.useEffect(()=>{f("error","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},n={render:()=>(c.useEffect(()=>{f("warning","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},o={render:()=>(c.useEffect(()=>{f("info","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))};var d,u,l;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      Toast("success", "Title", "This is a description", false);
    }, []);
    return <Flex w="fit-content" flexDir="column" />;
  }
}`,...(l=(u=t.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var T,x,g;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      Toast("error", "Title", "This is a description", false);
    }, []);
    return <Flex w="fit-content" flexDir="column" />;
  }
}`,...(g=(x=s.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var b,w,E;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      Toast("warning", "Title", "This is a description", false);
    }, []);
    return <Flex w="fit-content" flexDir="column" />;
  }
}`,...(E=(w=n.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};var D,h,y;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      Toast("info", "Title", "This is a description", false);
    }, []);
    return <Flex w="fit-content" flexDir="column" />;
  }
}`,...(y=(h=o.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};const Z=["Success","Error","Warning","Info"];export{s as Error,o as Info,t as Success,n as Warning,Z as __namedExportsOrder,Y as default};
