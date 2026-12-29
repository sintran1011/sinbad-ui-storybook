import{n as e}from"./chunk-zsgVPwQN.js";import{Gt as t,Yt as n,a as r,jt as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_,v,y;e((()=>{r(),a(),u(),t(),f=c(),p={title:`Button/GlassIconButton`,component:i,tags:[`autodocs`]},m={args:{color:`blue`,size:52,label:`Settings`},render:function(e,t){let{GlassIconButton:r}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(r,{...e,icon:(0,f.jsx)(n,{})})}},h={render:function(e,t){let{GlassIconButton:r}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`blue`,`purple`,`red`,`indigo`,`orange`,`green`,`teal`,`pink`,`graphite`,`silver`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsx)(r,{color:e,label:e,icon:(0,f.jsx)(n,{})})},e))})}},g={render:function(e,t){let{GlassIconButton:r}=t.globals.profile===`coffee`?s:o;return(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{label:`Small`,children:(0,f.jsx)(r,{size:36,icon:(0,f.jsx)(n,{}),label:`Small`})}),(0,f.jsx)(l,{label:`Default`,children:(0,f.jsx)(r,{size:44,icon:(0,f.jsx)(n,{}),label:`Default`})}),(0,f.jsx)(l,{label:`Large`,children:(0,f.jsx)(r,{size:60,icon:(0,f.jsx)(n,{}),label:`Large`})}),(0,f.jsx)(l,{label:`Loading`,children:(0,f.jsx)(r,{isLoading:!0,label:`Loading`})}),(0,f.jsx)(l,{label:`Disabled`,children:(0,f.jsx)(r,{disabled:!0,icon:(0,f.jsx)(n,{}),label:`Disabled`})})]})}},_={render:function(e,t){let{GlassIconButton:r}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`tilt`,`offset`,`circle`,`none`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsx)(r,{color:`blue`,size:56,plate:e,icon:(0,f.jsx)(n,{}),label:e})},e))})}},v={render:function(e,t){let{GlassIconButton:r}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`lift`,`float`,`press`,`none`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsx)(r,{color:`blue`,size:56,hover:e,icon:(0,f.jsx)(n,{}),label:e})},e))})}},y=[`Default`,`Colors`,`States`,`Plates`,`HoverAnimation`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { color: 'blue', size: 52, label: 'Settings' },
  render: function Demo(args, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <GlassIconButton {...args} icon={<Settings />} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {[
          'blue',
          'purple',
          'red',
          'indigo',
          'orange',
          'green',
          'teal',
          'pink',
          'graphite',
          'silver',
        ].map((color) => (
          <VariantSample key={color} label={color}>
            <GlassIconButton color={color} label={color} icon={<Settings />} />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Small">
          <GlassIconButton size={36} icon={<Settings />} label="Small" />
        </VariantSample>
        <VariantSample label="Default">
          <GlassIconButton size={44} icon={<Settings />} label="Default" />
        </VariantSample>
        <VariantSample label="Large">
          <GlassIconButton size={60} icon={<Settings />} label="Large" />
        </VariantSample>
        <VariantSample label="Loading">
          <GlassIconButton isLoading label="Loading" />
        </VariantSample>
        <VariantSample label="Disabled">
          <GlassIconButton disabled icon={<Settings />} label="Disabled" />
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['tilt', 'offset', 'circle', 'none'] as const).map((plate) => (
          <VariantSample key={plate} label={plate}>
            <GlassIconButton
              color="blue"
              size={56}
              plate={plate}
              icon={<Settings />}
              label={plate}
            />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['lift', 'float', 'press', 'none'] as const).map((hover) => (
          <VariantSample key={hover} label={hover}>
            <GlassIconButton
              color="blue"
              size={56}
              hover={hover}
              icon={<Settings />}
              label={hover}
            />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...v.parameters?.docs?.source}}}}))();export{h as Colors,m as Default,v as HoverAnimation,_ as Plates,g as States,y as __namedExportsOrder,p as default};