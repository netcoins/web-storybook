import{j as i}from"./jsx-runtime-tKJSBPf6.js";import{T as j,t as p}from"./index-a0Gm1iGd.js";import{r as c}from"./index-HigtaQTR.js";import"./iframe-DOryLiCV.js";import{F as a}from"./flex-CoOjiDVk.js";import"./portal-BqKbQ6Ne.js";import"./index-DzMh4kgF.js";import"./index-6zXJb83q.js";import"./index-B2f4Anca.js";import"./use-environment-context-h9zxVN1G.js";import"./create-context-C6Oc0sX7.js";import"./create-slot-recipe-context-DXfy0wFS.js";import"./factory-Fz8a4ae9.js";import"./create-recipe-context-R334ZgfS.js";import"./icons-DMWn4b8u.js";import"./index-u3mNxEVI.js";import"./index-BLVBAjsL.js";import"./index-pW82Y0Cx.js";import"./index-CAjd0yKu.js";import"./use-locale-context-DbUXT9L2.js";import"./factory-BYtetPkg.js";import"./spinner-CtVWDDnp.js";import"./stack-CUEc_HVX.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new e.Error().stack;r&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[r]="88ffa17c-f172-45b6-9fbe-0e0f29dc8b06",e._sentryDebugIdIdentifier="sentry-dbid-88ffa17c-f172-45b6-9fbe-0e0f29dc8b06")}catch{}const Y={component:j},f=(e,r,I,F)=>{const m=crypto.randomUUID();p.create({id:m,type:e,title:r,description:I,closable:!0,onStatusChange:({status:S})=>{S==="unmounted"&&p.dismiss(m)}})},t={render:()=>(c.useEffect(()=>{f("success","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},s={render:()=>(c.useEffect(()=>{f("error","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},n={render:()=>(c.useEffect(()=>{f("warning","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},o={render:()=>(c.useEffect(()=>{f("info","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))};var d,u,l;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
