import{n as e}from"./chunk-zsgVPwQN.js";import{It as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";import{n as s,r as c,t as l}from"./VariantGallery-DUoSns7V.js";var u,d,f,p,m;e((()=>{n(),r(),c(),u=o(),d={title:`Button/CopyButton`,component:t,tags:[`autodocs`]},f={render:function(e,t){let{CopyButton:n}=t.globals.profile===`coffee`?a:i;return(0,u.jsx)(n,{"aria-label":`Copy text`,onClick:()=>navigator.clipboard?.writeText(`Example`)})}},p={render:function(e,t){let{CopyButton:n}=t.globals.profile===`coffee`?a:i;return(0,u.jsxs)(l,{children:[(0,u.jsx)(s,{label:`Default`,children:(0,u.jsx)(n,{"aria-label":`Copy`,onClick:()=>navigator.clipboard?.writeText(`Example`)})}),(0,u.jsx)(s,{label:`Success`,children:(0,u.jsx)(n,{"aria-label":`Copied`,isSuccess:!0})}),(0,u.jsx)(s,{label:`Disabled`,children:(0,u.jsx)(n,{"aria-label":`Copy disabled`,disabled:!0})})]})}},m=[`Default`,`States`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { CopyButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <CopyButton
        aria-label="Copy text"
        onClick={() => navigator.clipboard?.writeText('Example')}
      />
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}}}))();export{f as Default,p as States,m as __namedExportsOrder,d as default};