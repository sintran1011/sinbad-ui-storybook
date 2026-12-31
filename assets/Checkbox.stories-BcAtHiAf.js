import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{G as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";import{n as c,r as l,t as u}from"./VariantGallery-BMFqaVCw.js";var d=t({Default:()=>m,States:()=>h,__namedExportsOrder:()=>g,default:()=>p}),f,p,m,h,g,_=e((()=>{r(),i(),l(),f=s(),p={title:`Form/Checkbox`,component:n,tags:[`autodocs`]},m={args:{defaultChecked:!0,"aria-label":`Select item`},render:function(e,t){let{Checkbox:n}=t.globals.profile===`coffee`?o:a;return(0,f.jsx)(n,{...e})}},h={render:function(e,t){let{Checkbox:n}=t.globals.profile===`coffee`?o:a;return(0,f.jsxs)(u,{children:[(0,f.jsx)(c,{label:`Unchecked`,children:(0,f.jsx)(n,{"aria-label":`Unchecked`})}),(0,f.jsx)(c,{label:`Checked`,children:(0,f.jsx)(n,{defaultChecked:!0,"aria-label":`Checked`})}),(0,f.jsx)(c,{label:`Indeterminate`,children:(0,f.jsx)(n,{defaultChecked:`indeterminate`,"aria-label":`Indeterminate`})}),(0,f.jsxs)(c,{label:`Disabled`,children:[(0,f.jsx)(n,{disabled:!0,"aria-label":`Disabled`}),(0,f.jsx)(n,{disabled:!0,defaultChecked:!0,"aria-label":`Disabled checked`})]}),(0,f.jsx)(c,{label:`Invalid`,children:(0,f.jsx)(n,{"aria-invalid":!0,"aria-label":`Invalid`})})]})}},g=[`Default`,`States`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { defaultChecked: true, 'aria-label': 'Select item' },
  render: function Demo(args, context) {
    const { Checkbox } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Checkbox {...args} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Checkbox } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Unchecked">
          <Checkbox aria-label="Unchecked" />
        </VariantSample>
        <VariantSample label="Checked">
          <Checkbox defaultChecked aria-label="Checked" />
        </VariantSample>
        <VariantSample label="Indeterminate">
          <Checkbox defaultChecked="indeterminate" aria-label="Indeterminate" />
        </VariantSample>
        <VariantSample label="Disabled">
          <Checkbox disabled aria-label="Disabled" />
          <Checkbox disabled defaultChecked aria-label="Disabled checked" />
        </VariantSample>
        <VariantSample label="Invalid">
          <Checkbox aria-invalid aria-label="Invalid" />
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...h.parameters?.docs?.source}}}}));_();export{m as Default,h as States,g as __namedExportsOrder,p as default,_ as n,d as t};