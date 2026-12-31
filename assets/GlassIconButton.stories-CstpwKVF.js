import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Gt as n,Jt as r,a as i,jt as a,n as o,o as s,t as c}from"./coffee-B5WoxL2u.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=t({Colors:()=>_,Default:()=>g,HoverAnimation:()=>b,Plates:()=>y,States:()=>v,__namedExportsOrder:()=>x,default:()=>h}),m,h,g,_,v,y,b,x,S=e((()=>{i(),o(),d(),n(),m=l(),h={title:`Button/GlassIconButton`,component:a,tags:[`autodocs`]},g={args:{color:`blue`,size:52,label:`Settings`},render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(n,{...e,icon:(0,m.jsx)(r,{})})}},_={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`blue`,`purple`,`red`,`indigo`,`orange`,`green`,`teal`,`pink`,`graphite`,`silver`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsx)(n,{color:e,label:e,icon:(0,m.jsx)(r,{})})},e))})}},v={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{label:`Small`,children:(0,m.jsx)(n,{size:36,icon:(0,m.jsx)(r,{}),label:`Small`})}),(0,m.jsx)(u,{label:`Default`,children:(0,m.jsx)(n,{size:44,icon:(0,m.jsx)(r,{}),label:`Default`})}),(0,m.jsx)(u,{label:`Large`,children:(0,m.jsx)(n,{size:60,icon:(0,m.jsx)(r,{}),label:`Large`})}),(0,m.jsx)(u,{label:`Loading`,children:(0,m.jsx)(n,{isLoading:!0,label:`Loading`})}),(0,m.jsx)(u,{label:`Disabled`,children:(0,m.jsx)(n,{disabled:!0,icon:(0,m.jsx)(r,{}),label:`Disabled`})})]})}},y={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`tilt`,`offset`,`circle`,`none`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsx)(n,{color:`blue`,size:56,plate:e,icon:(0,m.jsx)(r,{}),label:e})},e))})}},b={render:function(e,t){let{GlassIconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`lift`,`float`,`press`,`none`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsx)(n,{color:`blue`,size:56,hover:e,icon:(0,m.jsx)(r,{}),label:e})},e))})}},x=[`Default`,`Colors`,`States`,`Plates`,`HoverAnimation`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { color: 'blue', size: 52, label: 'Settings' },
  render: function Demo(args, context) {
    const { GlassIconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <GlassIconButton {...args} icon={<Settings />} />
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}}}));S();export{_ as Colors,g as Default,b as HoverAnimation,y as Plates,v as States,x as __namedExportsOrder,h as default,S as n,p as t};