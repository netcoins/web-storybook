import{j as i}from"./jsx-runtime-BxwPOpSH.js";import{T as j,t as p}from"./index-B7lIqVfR.js";import{r as c}from"./index-DUbQq-ge.js";import"./iframe-DgTvBcVe.js";import{F as a}from"./flex-DWN7P-LG.js";import"./portal-U9EGNamw.js";import"./index-DzMh4kgF.js";import"./index-DksNZ59n.js";import"./index-MptJ1gCZ.js";import"./use-environment-context-Ce9n8O8d.js";import"./create-context-BjALa8lX.js";import"./create-slot-recipe-context-D7h7pEpv.js";import"./factory-BYW7bb9O.js";import"./create-recipe-context-tH46JwfB.js";import"./icons-CqH7KbyH.js";import"./index-EjKzCp7j.js";import"./index-BLVBAjsL.js";import"./index-pW82Y0Cx.js";import"./index-CAjd0yKu.js";import"./use-locale-context-Ca1qzHYP.js";import"./factory-z98hVOax.js";import"./spinner-CjdqzGzL.js";import"./stack-BOSnElZ-.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new e.Error().stack;r&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[r]="88ffa17c-f172-45b6-9fbe-0e0f29dc8b06",e._sentryDebugIdIdentifier="sentry-dbid-88ffa17c-f172-45b6-9fbe-0e0f29dc8b06")}catch{}const Y={component:j},f=(e,r,I,F)=>{const m=crypto.randomUUID();p.create({id:m,type:e,title:r,description:I,closable:!0,onStatusChange:({status:S})=>{S==="unmounted"&&p.dismiss(m)}})},t={render:()=>(c.useEffect(()=>{f("success","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},s={render:()=>(c.useEffect(()=>{f("error","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},n={render:()=>(c.useEffect(()=>{f("warning","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},o={render:()=>(c.useEffect(()=>{f("info","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))};var d,u,l;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
