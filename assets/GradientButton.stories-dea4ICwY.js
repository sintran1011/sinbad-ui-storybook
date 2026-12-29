import{n as e}from"./chunk-zsgVPwQN.js";import{At as t,Gt as n,Xt as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_,v,y,b;e((()=>{i(),a(),n(),u(),f=c(),p={title:`Button/GradientButton`,component:t,tags:[`autodocs`],argTypes:{color:{control:`select`,options:[`blue`,`red`,`orange`,`pink`,`green`,`yellow`]}}},m={args:{children:`Continue`,color:`blue`,star:!0},render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(n,{...e})}},h={...m,args:{...m.args,isLoading:!0}},g={...m,args:{...m.args,isSuccess:!0}},_={render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(`div`,{className:`space-y-5`,children:[!1,!0].map(e=>(0,f.jsxs)(`div`,{className:`space-y-2`,children:[(0,f.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground`,children:e?`With star border`:`Gradient`}),(0,f.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`blue`,`red`,`orange`,`pink`,`green`,`yellow`].map(t=>(0,f.jsx)(n,{color:t,star:e,children:t},t))})]},String(e)))})}},v={render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsxs)(n,{size:e,"aria-label":e,children:[(0,f.jsx)(r,{className:`size-4`}),e.startsWith(`icon`)?null:`Add`]})},e))})}},y={render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{label:`Default`,children:(0,f.jsx)(n,{children:`Continue`})}),(0,f.jsx)(l,{label:`Loading`,children:(0,f.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Success`,children:(0,f.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Disabled`,children:(0,f.jsx)(n,{disabled:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`As link`,children:(0,f.jsx)(n,{asChild:!0,children:(0,f.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},b=[`Default`,`Loading`,`Success`,`Colors`,`Sizes`,`States`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { children: 'Continue', color: 'blue', star: true },
  render: function Demo(args, context) {
    const { GradientButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <GradientButton {...args} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isLoading: true } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSuccess: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GradientButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="space-y-5">
        {[false, true].map((star) => (
          <div key={String(star)} className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              {star ? 'With star border' : 'Gradient'}
            </p>
            <div className="flex flex-wrap gap-3">
              {(['blue', 'red', 'orange', 'pink', 'green', 'yellow'] as const).map((color) => (
                <GradientButton key={color} color={color} star={star}>
                  {color}
                </GradientButton>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GradientButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['xs', 'sm', 'default', 'lg', 'icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map(
          (size) => (
            <VariantSample key={size} label={size}>
              <GradientButton size={size} aria-label={size}>
                <Plus className="size-4" />
                {size.startsWith('icon') ? null : 'Add'}
              </GradientButton>
            </VariantSample>
          ),
        )}
      </VariantGallery>
    )
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GradientButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <GradientButton>Continue</GradientButton>
        </VariantSample>
        <VariantSample label="Loading">
          <GradientButton isLoading>Continue</GradientButton>
        </VariantSample>
        <VariantSample label="Success">
          <GradientButton isSuccess>Continue</GradientButton>
        </VariantSample>
        <VariantSample label="Disabled">
          <GradientButton disabled>Continue</GradientButton>
        </VariantSample>
        <VariantSample label="As link">
          <GradientButton asChild>
            <a href="#demo">Continue</a>
          </GradientButton>
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...y.parameters?.docs?.source}}}}))();export{_ as Colors,m as Default,h as Loading,v as Sizes,y as States,g as Success,b as __namedExportsOrder,p as default};