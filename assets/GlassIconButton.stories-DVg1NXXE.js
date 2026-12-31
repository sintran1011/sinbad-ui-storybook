import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{$t as n,Gt as r,Yt as i,Zt as a,a as o,jt as s,n as c,o as l,qt as u,t as d}from"./coffee-OzGVkF_d.js";import{t as f}from"./jsx-runtime-CM0gwDA6.js";import{n as p,r as m,t as h}from"./VariantGallery-BMFqaVCw.js";var g=t({Colors:()=>b,Default:()=>y,HoverAnimation:()=>T,IconColors:()=>x,Plates:()=>w,Presets:()=>S,States:()=>C,__namedExportsOrder:()=>E,default:()=>v}),_,v,y,b,x,S,C,w,T,E,D=e((()=>{o(),c(),m(),r(),_=f(),v={title:`Button/GlassIconButton`,component:s,tags:[`autodocs`],argTypes:{preset:{control:`select`,options:[`clear`,`apps`]},iconColor:{control:`color`},plate:{control:`select`,options:[`none`,`tilt`,`offset`,`circle`]}}},y={args:{size:52,label:`Settings`},render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?d:l;return(0,_.jsx)(n,{...e,icon:(0,_.jsx)(i,{})})}},b={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?d:l;return(0,_.jsx)(h,{children:[`blue`,`purple`,`red`,`indigo`,`orange`,`green`,`teal`,`pink`,`graphite`,`silver`].map(e=>(0,_.jsx)(p,{label:e,children:(0,_.jsx)(n,{preset:`apps`,color:e,label:e,icon:(0,_.jsx)(i,{})})},e))})}},x={render:function(e,t){let{GlassIconButton:r}=t.globals.profile===`coffee`?d:l;return(0,_.jsxs)(h,{children:[(0,_.jsx)(p,{label:`View`,children:(0,_.jsx)(r,{iconColor:`#f97316`,icon:(0,_.jsx)(n,{}),label:`View`})}),(0,_.jsx)(p,{label:`Edit`,children:(0,_.jsx)(r,{iconColor:`#3b82f6`,icon:(0,_.jsx)(a,{}),label:`Edit`})}),(0,_.jsx)(p,{label:`Delete`,children:(0,_.jsx)(r,{iconColor:`#ef4444`,icon:(0,_.jsx)(u,{}),label:`Delete`})})]})}},S={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?d:l;return(0,_.jsx)(h,{children:[`clear`,`apps`].map(e=>(0,_.jsx)(p,{label:e,children:(0,_.jsx)(n,{preset:e,icon:(0,_.jsx)(i,{}),label:e})},e))})}},C={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?d:l;return(0,_.jsxs)(h,{children:[(0,_.jsx)(p,{label:`Small`,children:(0,_.jsx)(n,{size:36,icon:(0,_.jsx)(i,{}),label:`Small`})}),(0,_.jsx)(p,{label:`Default`,children:(0,_.jsx)(n,{size:44,icon:(0,_.jsx)(i,{}),label:`Default`})}),(0,_.jsx)(p,{label:`Large`,children:(0,_.jsx)(n,{size:60,icon:(0,_.jsx)(i,{}),label:`Large`})}),(0,_.jsx)(p,{label:`Loading`,children:(0,_.jsx)(n,{isLoading:!0,label:`Loading`})}),(0,_.jsx)(p,{label:`Disabled`,children:(0,_.jsx)(n,{disabled:!0,icon:(0,_.jsx)(i,{}),label:`Disabled`})})]})}},w={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?d:l;return(0,_.jsx)(h,{children:[`tilt`,`offset`,`circle`,`none`].map(e=>(0,_.jsx)(p,{label:e,children:(0,_.jsx)(n,{color:`blue`,size:56,plate:e,icon:(0,_.jsx)(i,{}),label:e})},e))})}},T={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?d:l;return(0,_.jsx)(h,{children:[`lift`,`float`,`press`,`none`].map(e=>(0,_.jsx)(p,{label:e,children:(0,_.jsx)(n,{color:`blue`,size:56,hover:e,icon:(0,_.jsx)(i,{}),label:e})},e))})}},E=[`Default`,`Colors`,`IconColors`,`Presets`,`States`,`Plates`,`HoverAnimation`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { size: 52, label: 'Settings' },
  render: function Demo(args, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <GlassIconButton {...args} icon={<Settings />} />
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
            <GlassIconButton preset="apps" color={color} label={color} icon={<Settings />} />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="View">
          <GlassIconButton iconColor="#f97316" icon={<Eye />} label="View" />
        </VariantSample>
        <VariantSample label="Edit">
          <GlassIconButton iconColor="#3b82f6" icon={<Pencil />} label="Edit" />
        </VariantSample>
        <VariantSample label="Delete">
          <GlassIconButton iconColor="#ef4444" icon={<Trash2 />} label="Delete" />
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['clear', 'apps'] as const).map((preset) => (
          <VariantSample key={preset} label={preset}>
            <GlassIconButton preset={preset} icon={<Settings />} label={preset} />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}}}));D();export{b as Colors,y as Default,T as HoverAnimation,x as IconColors,w as Plates,S as Presets,C as States,E as __namedExportsOrder,v as default,D as n,g as t};