import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,c as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";import{n as s,r as c,t as l}from"./VariantGallery-DUoSns7V.js";var u,d,f,p,m,h;e((()=>{t(),r(),c(),u=o(),d={title:`Toggle/Switch`,component:n,tags:[`autodocs`]},f={args:{defaultChecked:!0,"aria-label":`Enable notifications`},render:function(e,t){let{Switch:n}=t.globals.profile===`coffee`?a:i;return(0,u.jsx)(n,{...e})}},p={render:function(e,t){let{Switch:n}=t.globals.profile===`coffee`?a:i;return(0,u.jsx)(l,{children:[`green`,`orange`,`blue`,`red`].map(e=>(0,u.jsxs)(s,{label:e,children:[(0,u.jsx)(n,{color:e,defaultChecked:!0,"aria-label":e+` on`}),(0,u.jsx)(n,{color:e,"aria-label":e+` off`})]},e))})}},m={render:function(e,t){let{Switch:n}=t.globals.profile===`coffee`?a:i;return(0,u.jsxs)(l,{children:[(0,u.jsx)(s,{label:`Small`,children:(0,u.jsx)(n,{size:`sm`,defaultChecked:!0,"aria-label":`Small`})}),(0,u.jsx)(s,{label:`Default`,children:(0,u.jsx)(n,{defaultChecked:!0,"aria-label":`Default`})}),(0,u.jsx)(s,{label:`Checked content`,children:(0,u.jsx)(n,{defaultChecked:!0,checkedContent:`✓`,"aria-label":`Checked content`})}),(0,u.jsxs)(s,{label:`Disabled`,children:[(0,u.jsx)(n,{disabled:!0,defaultChecked:!0,"aria-label":`Disabled on`}),(0,u.jsx)(n,{disabled:!0,"aria-label":`Disabled off`})]}),(0,u.jsx)(s,{label:`Invalid`,children:(0,u.jsx)(n,{"aria-invalid":!0,"aria-label":`Invalid`})})]})}},h=[`Default`,`Colors`,`SizesAndStates`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { defaultChecked: true, 'aria-label': 'Enable notifications' },
  render: function Demo(args, context) {
    const { Switch } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Switch {...args} />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Switch } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['green', 'orange', 'blue', 'red'] as const).map((color) => (
          <VariantSample key={color} label={color}>
            <Switch color={color} defaultChecked aria-label={color + ' on'} />
            <Switch color={color} aria-label={color + ' off'} />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Switch } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Small">
          <Switch size="sm" defaultChecked aria-label="Small" />
        </VariantSample>
        <VariantSample label="Default">
          <Switch defaultChecked aria-label="Default" />
        </VariantSample>
        <VariantSample label="Checked content">
          <Switch defaultChecked checkedContent="✓" aria-label="Checked content" />
        </VariantSample>
        <VariantSample label="Disabled">
          <Switch disabled defaultChecked aria-label="Disabled on" />
          <Switch disabled aria-label="Disabled off" />
        </VariantSample>
        <VariantSample label="Invalid">
          <Switch aria-invalid aria-label="Invalid" />
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...m.parameters?.docs?.source}}}}))();export{p as Colors,f as Default,m as SizesAndStates,h as __namedExportsOrder,d as default};