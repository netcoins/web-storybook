import{j as i}from"./jsx-runtime-BMCJ40xb.js";import{T as j,t as p}from"./index-CrdlCpC-.js";import{r as c}from"./index-RjP37nKy.js";import"./iframe-DIByjGQx.js";import{F as a}from"./flex-CW9YGnCx.js";import"./portal-bBgSR1Qs.js";import"./index-DzMh4kgF.js";import"./index-DoXY_x8t.js";import"./index-nqgJwgS2.js";import"./use-environment-context-CKIVAf-s.js";import"./create-context-CMFRJhcz.js";import"./create-slot-recipe-context-MzKi3YGA.js";import"./factory-DVFOPplt.js";import"./create-recipe-context-BVEySvie.js";import"./icons-C_nIZ99r.js";import"./index-DT8QRpIn.js";import"./index-BLVBAjsL.js";import"./index-pW82Y0Cx.js";import"./index-CAjd0yKu.js";import"./use-locale-context-Bh9pw3p-.js";import"./factory-En-QsK-l.js";import"./spinner-sxbGC5TI.js";import"./stack-YSPo0eLa.js";try{let e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new e.Error().stack;r&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[r]="88ffa17c-f172-45b6-9fbe-0e0f29dc8b06",e._sentryDebugIdIdentifier="sentry-dbid-88ffa17c-f172-45b6-9fbe-0e0f29dc8b06")}catch{}const Y={component:j},f=(e,r,I,F)=>{const m=crypto.randomUUID();p.create({id:m,type:e,title:r,description:I,closable:!0,onStatusChange:({status:S})=>{S==="unmounted"&&p.dismiss(m)}})},t={render:()=>(c.useEffect(()=>{f("success","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},s={render:()=>(c.useEffect(()=>{f("error","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},n={render:()=>(c.useEffect(()=>{f("warning","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))},o={render:()=>(c.useEffect(()=>{f("info","Title","This is a description")},[]),i.jsx(a,{w:"fit-content",flexDir:"column"}))};var d,u,l;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
