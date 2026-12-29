import{n as e}from"./chunk-zsgVPwQN.js";import{Gt as t,Ht as n,Yt as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_,v,y;e((()=>{i(),a(),u(),t(),f=c(),p={title:`Button/IconButton`,component:n,tags:[`autodocs`]},m={args:{color:`blue`,"aria-label":`Settings`},render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(n,{...e,children:(0,f.jsx)(r,{})})}},h=[`inherit`,`primary`,`slate`,`contrast`,`blue`,`cyan`,`pink`,`sky`,`indigo`,`emerald`,`amber`,`orange`,`purple`,`red`,`green`],g={render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:h.map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsx)(n,{color:e,"aria-label":e,children:(0,f.jsx)(r,{})})},e))})}},_={render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsx)(n,{size:e,"aria-label":e,color:`blue`,children:(0,f.jsx)(r,{})})},e))})}},v={render:function(e,t){let{IconButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsxs)(d,{children:[[`default`,`outline`,`secondary`,`ghost`,`destructive`,`link`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsx)(n,{variant:e,"aria-label":e,children:(0,f.jsx)(r,{})})},e)),(0,f.jsx)(l,{label:`Loading`,children:(0,f.jsx)(n,{"aria-label":`Loading`,isLoading:!0,children:(0,f.jsx)(r,{})})}),(0,f.jsx)(l,{label:`Success`,children:(0,f.jsx)(n,{"aria-label":`Success`,isSuccess:!0,children:(0,f.jsx)(r,{})})}),(0,f.jsx)(l,{label:`Disabled`,children:(0,f.jsx)(n,{"aria-label":`Disabled`,disabled:!0,children:(0,f.jsx)(r,{})})})]})}},y=[`Default`,`Colors`,`Sizes`,`VariantsAndStates`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { color: 'blue', 'aria-label': 'Settings' },
  render: function Demo(args, context) {
    const { IconButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <IconButton {...args}>
        <Settings />
      </IconButton>
    )
  },
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}}}))();export{g as Colors,m as Default,_ as Sizes,v as VariantsAndStates,y as __namedExportsOrder,p as default};