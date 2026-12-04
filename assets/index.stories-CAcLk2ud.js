import{j as t}from"./jsx-runtime-B3efmJMk.js";import{S as d,E as l}from"./index-BrfpfLyT.js";import{E as m}from"./index-Dp3kdfyu.js";import"./iframe-BvVFw0VT.js";import{u as c}from"./use-disclosure-q_q69Wek.js";import"./types-BFApEsge.js";import"./index-BZnF4b4T.js";import"./color-mode-BGBDTeZY.js";import"./iconBase-DFS6W_9v.js";import"./icon-button-BDPKi3W_.js";import"./button-fuf6cQ33.js";import"./factory-CgHgmzqS.js";import"./create-recipe-context-jdMDA3lw.js";import"./attr-DhmmAXiK.js";import"./spinner-BB3s1rmo.js";import"./skeleton-CSQ1JPh2.js";import"./index-CpDrbSst.js";import"./stack-D00cstP1.js";import"./flex-BGR_g8Fw.js";import"./icon-Bx4Qdi-F.js";import"./index-RtgzYxYQ.js";import"./index-Bc84n_yB.js";import"./index-q6ni8JcK.js";import"./useTranslation-BDBRQhV-.js";import"./context-B6NKHY6v.js";import"./dialog-BaGXRBz9.js";import"./create-slot-recipe-context-Bmu7EpoG.js";import"./create-context-J1lWTQS4.js";import"./render-strategy-jV1ISIWy.js";import"./create-split-props-1H4FxmAF.js";import"./split-presence-props-DXzEKp2t.js";import"./use-presence-context-CMJSuQFN.js";import"./index-DzMh4kgF.js";import"./index-BLVBAjsL.js";import"./index-B2g7r47g.js";import"./index-DwwC8aHv.js";import"./index-pQvMaVf5.js";import"./use-event-DiN3gKKj.js";import"./index-nvizI-3a.js";import"./index-pW82Y0Cx.js";import"./index-DNUNnsZv.js";import"./index-CAjd0yKu.js";import"./use-environment-context-FzcxlW3K.js";import"./use-locale-context-CxJK0Mgz.js";import"./factory-DmiqZTfn.js";import"./use-callback-ref-DFrS-GsS.js";try{let o=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new o.Error().stack;r&&(o._sentryDebugIds=o._sentryDebugIds||{},o._sentryDebugIds[r]="695eb06b-ac27-41c4-81db-228b750f159f",o._sentryDebugIdIdentifier="sentry-dbid-695eb06b-ac27-41c4-81db-228b750f159f")}catch{}const u={title:"There was an error",description:"Something went wrong."},po={component:m,args:u,tags:["pending"]},e={render:o=>{const{open:r,onOpen:s,onClose:a}=c();return t.jsxs(t.Fragment,{children:[t.jsx(d,{type:"button",variant:l.PRIMARY_BLUE_OUTLINE,onClick:s,children:"Open Modal"}),t.jsx(m,{...o,open:r,onClose:a})]})},args:{}};var n,i,p;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: args => {
    const {
      open,
      onOpen,
      onClose
    } = useDisclosure();
    return <>
                <StandardButton type="button" variant={ENUM_BUTTON_VARIANTS.PRIMARY_BLUE_OUTLINE} onClick={onOpen}>
                    Open Modal
                </StandardButton>
                <ErrorModal {...args} open={open} onClose={onClose} />
            </>;
  },
  args: {}
}`,...(p=(i=e.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};const mo=["Default"];export{e as Default,mo as __namedExportsOrder,po as default};
