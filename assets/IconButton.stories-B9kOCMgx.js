import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Gt as n,Ht as r,Jt as i,a,n as o,o as s,t as c}from"./coffee-B5WoxL2u.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=t({Colors:()=>v,Default:()=>g,Sizes:()=>y,VariantsAndStates:()=>b,__namedExportsOrder:()=>x,default:()=>h}),m,h,g,_,v,y,b,x,S=e((()=>{a(),o(),d(),n(),m=l(),h={title:`Button/IconButton`,component:r,tags:[`autodocs`]},g={args:{color:`blue`,"aria-label":`Settings`},render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(n,{...e,children:(0,m.jsx)(i,{})})}},_=[`inherit`,`primary`,`slate`,`contrast`,`blue`,`cyan`,`pink`,`sky`,`indigo`,`emerald`,`amber`,`orange`,`purple`,`red`,`green`],v={render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:_.map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsx)(n,{color:e,"aria-label":e,children:(0,m.jsx)(i,{})})},e))})}},y={render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsx)(n,{size:e,"aria-label":e,color:`blue`,children:(0,m.jsx)(i,{})})},e))})}},b={render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsxs)(f,{children:[[`default`,`outline`,`secondary`,`ghost`,`destructive`,`link`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsx)(n,{variant:e,"aria-label":e,children:(0,m.jsx)(i,{})})},e)),(0,m.jsx)(u,{label:`Loading`,children:(0,m.jsx)(n,{"aria-label":`Loading`,isLoading:!0,children:(0,m.jsx)(i,{})})}),(0,m.jsx)(u,{label:`Success`,children:(0,m.jsx)(n,{"aria-label":`Success`,isSuccess:!0,children:(0,m.jsx)(i,{})})}),(0,m.jsx)(u,{label:`Disabled`,children:(0,m.jsx)(n,{"aria-label":`Disabled`,disabled:!0,children:(0,m.jsx)(i,{})})})]})}},x=[`Default`,`Colors`,`Sizes`,`VariantsAndStates`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { color: 'blue', 'aria-label': 'Settings' },
  render: function Demo(args, context) {
    const { IconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <IconButton {...args}>
        <Settings />
      </IconButton>
    )
  },
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { IconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {colors.map((color) => (
          <VariantSample key={color} label={color}>
            <IconButton color={color} aria-label={color}>
              <Settings />
            </IconButton>
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { IconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map((size) => (
          <VariantSample key={size} label={size}>
            <IconButton size={size} aria-label={size} color="blue">
              <Settings />
            </IconButton>
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { IconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const).map(
          (variant) => (
            <VariantSample key={variant} label={variant}>
              <IconButton variant={variant} aria-label={variant}>
                <Settings />
              </IconButton>
            </VariantSample>
          ),
        )}
        <VariantSample label="Loading">
          <IconButton aria-label="Loading" isLoading>
            <Settings />
          </IconButton>
        </VariantSample>
        <VariantSample label="Success">
          <IconButton aria-label="Success" isSuccess>
            <Settings />
          </IconButton>
        </VariantSample>
        <VariantSample label="Disabled">
          <IconButton aria-label="Disabled" disabled>
            <Settings />
          </IconButton>
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...b.parameters?.docs?.source}}}}));S();export{v as Colors,g as Default,y as Sizes,b as VariantsAndStates,x as __namedExportsOrder,h as default,S as n,p as t};