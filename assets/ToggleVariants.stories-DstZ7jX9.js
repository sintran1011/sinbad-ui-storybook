import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{Ut as i,a,n as o,o as s,t as c}from"./coffee-BMbkrrZY.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=n({Default:()=>_,VariantsAndSizes:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y,b=e((()=>{a(),o(),d(),m=t(r(),1),h=l(),g={title:`Toggle/ToggleVariants`,component:i,tags:[`autodocs`]},_={render:function(e,t){let{toggleVariants:n}=t.globals.profile===`coffee`?c:s,[r,i]=(0,m.useState)(!1);return(0,h.jsx)(`button`,{type:`button`,"aria-pressed":r,"data-state":r?`on`:`off`,className:n({variant:`outline`}),onClick:()=>i(!r),children:`Toggle`})}},v={render:function(e,t){let{toggleVariants:n}=t.globals.profile===`coffee`?c:s;return(0,h.jsx)(f,{children:[`default`,`outline`].flatMap(e=>[`sm`,`default`,`lg`].map(t=>(0,h.jsxs)(u,{label:e+` · `+t,children:[(0,h.jsx)(`button`,{type:`button`,"aria-pressed":!1,className:n({variant:e,size:t}),children:`Off`}),(0,h.jsx)(`button`,{type:`button`,"aria-pressed":!0,"data-state":`on`,className:n({variant:e,size:t}),children:`On`})]},e+t)))})}},y=[`Default`,`VariantsAndSizes`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { toggleVariants } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [active, setActive] = useState(false)
    return (
      <button
        type="button"
        aria-pressed={active}
        data-state={active ? 'on' : 'off'}
        className={toggleVariants({ variant: 'outline' })}
        onClick={() => setActive(!active)}
      >
        Toggle
      </button>
    )
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { toggleVariants } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['default', 'outline'] as const).flatMap((variant) =>
          (['sm', 'default', 'lg'] as const).map((size) => (
            <VariantSample key={variant + size} label={variant + ' · ' + size}>
              <button
                type="button"
                aria-pressed={false}
                className={toggleVariants({ variant, size })}
              >
                Off
              </button>
              <button
                type="button"
                aria-pressed
                data-state="on"
                className={toggleVariants({ variant, size })}
              >
                On
              </button>
            </VariantSample>
          )),
        )}
      </VariantGallery>
    )
  },
}`,...v.parameters?.docs?.source}}}}));b();export{_ as Default,v as VariantsAndSizes,y as __namedExportsOrder,g as default,b as n,p as t};