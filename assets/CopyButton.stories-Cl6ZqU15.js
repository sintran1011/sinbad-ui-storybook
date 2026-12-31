import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{It as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";import{n as c,r as l,t as u}from"./VariantGallery-BMFqaVCw.js";var d=t({Default:()=>m,States:()=>h,__namedExportsOrder:()=>g,default:()=>p}),f,p,m,h,g,_=e((()=>{r(),i(),l(),f=s(),p={title:`Button/CopyButton`,component:n,tags:[`autodocs`]},m={render:function(e,t){let{CopyButton:n}=t.globals.profile===`coffee`?o:a;return(0,f.jsx)(n,{"aria-label":`Copy text`,onClick:()=>navigator.clipboard?.writeText(`Example`)})}},h={render:function(e,t){let{CopyButton:n}=t.globals.profile===`coffee`?o:a;return(0,f.jsxs)(u,{children:[(0,f.jsx)(c,{label:`Default`,children:(0,f.jsx)(n,{"aria-label":`Copy`,onClick:()=>navigator.clipboard?.writeText(`Example`)})}),(0,f.jsx)(c,{label:`Success`,children:(0,f.jsx)(n,{"aria-label":`Copied`,isSuccess:!0})}),(0,f.jsx)(c,{label:`Disabled`,children:(0,f.jsx)(n,{"aria-label":`Copy disabled`,disabled:!0})})]})}},g=[`Default`,`States`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { CopyButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <CopyButton
        aria-label="Copy text"
        onClick={() => navigator.clipboard?.writeText('Example')}
      />
    )
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { CopyButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <CopyButton aria-label="Copy" onClick={() => navigator.clipboard?.writeText('Example')} />
        </VariantSample>
        <VariantSample label="Success">
          <CopyButton aria-label="Copied" isSuccess />
        </VariantSample>
        <VariantSample label="Disabled">
          <CopyButton aria-label="Copy disabled" disabled />
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...h.parameters?.docs?.source}}}}));_();export{m as Default,h as States,g as __namedExportsOrder,p as default,_ as n,d as t};