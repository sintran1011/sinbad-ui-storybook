import{n as e}from"./chunk-zsgVPwQN.js";import{G as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";import{n as s,r as c,t as l}from"./VariantGallery-DUoSns7V.js";var u,d,f,p,m;e((()=>{n(),r(),c(),u=o(),d={title:`Form/Checkbox`,component:t,tags:[`autodocs`]},f={args:{defaultChecked:!0,"aria-label":`Select item`},render:function(e,t){let{Checkbox:n}=t.globals.profile===`coffee`?a:i;return(0,u.jsx)(n,{...e})}},p={render:function(e,t){let{Checkbox:n}=t.globals.profile===`coffee`?a:i;return(0,u.jsxs)(l,{children:[(0,u.jsx)(s,{label:`Unchecked`,children:(0,u.jsx)(n,{"aria-label":`Unchecked`})}),(0,u.jsx)(s,{label:`Checked`,children:(0,u.jsx)(n,{defaultChecked:!0,"aria-label":`Checked`})}),(0,u.jsx)(s,{label:`Indeterminate`,children:(0,u.jsx)(n,{defaultChecked:`indeterminate`,"aria-label":`Indeterminate`})}),(0,u.jsxs)(s,{label:`Disabled`,children:[(0,u.jsx)(n,{disabled:!0,"aria-label":`Disabled`}),(0,u.jsx)(n,{disabled:!0,defaultChecked:!0,"aria-label":`Disabled checked`})]}),(0,u.jsx)(s,{label:`Invalid`,children:(0,u.jsx)(n,{"aria-invalid":!0,"aria-label":`Invalid`})})]})}},m=[`Default`,`States`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { defaultChecked: true, 'aria-label': 'Select item' },
  render: function Demo(args, context) {
    const { Checkbox } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Checkbox {...args} />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}}}))();export{f as Default,p as States,m as __namedExportsOrder,d as default};