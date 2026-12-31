import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,c as r,n as i,o as a,t as o}from"./coffee-BMbkrrZY.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";import{n as c,r as l,t as u}from"./VariantGallery-BMFqaVCw.js";var d=t({Colors:()=>h,Default:()=>m,SizesAndStates:()=>g,__namedExportsOrder:()=>_,default:()=>p}),f,p,m,h,g,_,v=e((()=>{n(),i(),l(),f=s(),p={title:`Toggle/Switch`,component:r,tags:[`autodocs`]},m={args:{defaultChecked:!0,"aria-label":`Enable notifications`},render:function(e,t){let{Switch:n}=t.globals.profile===`coffee`?o:a;return(0,f.jsx)(n,{...e})}},h={render:function(e,t){let{Switch:n}=t.globals.profile===`coffee`?o:a;return(0,f.jsx)(u,{children:[`green`,`orange`,`blue`,`red`].map(e=>(0,f.jsxs)(c,{label:e,children:[(0,f.jsx)(n,{color:e,defaultChecked:!0,"aria-label":e+` on`}),(0,f.jsx)(n,{color:e,"aria-label":e+` off`})]},e))})}},g={render:function(e,t){let{Switch:n}=t.globals.profile===`coffee`?o:a;return(0,f.jsxs)(u,{children:[(0,f.jsx)(c,{label:`Small`,children:(0,f.jsx)(n,{size:`sm`,defaultChecked:!0,"aria-label":`Small`})}),(0,f.jsx)(c,{label:`Default`,children:(0,f.jsx)(n,{defaultChecked:!0,"aria-label":`Default`})}),(0,f.jsx)(c,{label:`Checked content`,children:(0,f.jsx)(n,{defaultChecked:!0,checkedContent:`✓`,"aria-label":`Checked content`})}),(0,f.jsxs)(c,{label:`Disabled`,children:[(0,f.jsx)(n,{disabled:!0,defaultChecked:!0,"aria-label":`Disabled on`}),(0,f.jsx)(n,{disabled:!0,"aria-label":`Disabled off`})]}),(0,f.jsx)(c,{label:`Invalid`,children:(0,f.jsx)(n,{"aria-invalid":!0,"aria-label":`Invalid`})})]})}},_=[`Default`,`Colors`,`SizesAndStates`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { defaultChecked: true, 'aria-label': 'Enable notifications' },
  render: function Demo(args, context) {
    const { Switch } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Switch {...args} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}}}));v();export{h as Colors,m as Default,g as SizesAndStates,_ as __namedExportsOrder,p as default,v as n,d as t};