import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{Ut as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_;e((()=>{i(),a(),u(),f=t(n(),1),p=c(),m={title:`Toggle/ToggleVariants`,component:r,tags:[`autodocs`]},h={render:function(e,t){let{toggleVariants:n}=t.globals.profile===`coffee`?s:o,[r,i]=(0,f.useState)(!1);return(0,p.jsx)(`button`,{type:`button`,"aria-pressed":r,"data-state":r?`on`:`off`,className:n({variant:`outline`}),onClick:()=>i(!r),children:`Toggle`})}},g={render:function(e,t){let{toggleVariants:n}=t.globals.profile===`coffee`?s:o;return(0,p.jsx)(d,{children:[`default`,`outline`].flatMap(e=>[`sm`,`default`,`lg`].map(t=>(0,p.jsxs)(l,{label:e+` · `+t,children:[(0,p.jsx)(`button`,{type:`button`,"aria-pressed":!1,className:n({variant:e,size:t}),children:`Off`}),(0,p.jsx)(`button`,{type:`button`,"aria-pressed":!0,"data-state":`on`,className:n({variant:e,size:t}),children:`On`})]},e+t)))})}},_=[`Default`,`VariantsAndSizes`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}}}))();export{h as Default,g as VariantsAndSizes,_ as __namedExportsOrder,m as default};