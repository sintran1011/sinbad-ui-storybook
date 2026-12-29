import{n as e}from"./chunk-zsgVPwQN.js";import{Dt as t,Gt as n,Xt as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_;e((()=>{i(),a(),n(),u(),f=c(),p={title:`Button/PrimaryButton`,component:t},m={args:{children:`Save changes`},render:(e,t)=>{let{PrimaryButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(n,{...e})}},h={render:function(e,t){let{PrimaryButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsxs)(n,{size:e,"aria-label":e,children:[(0,f.jsx)(r,{className:`size-4`}),e.startsWith(`icon`)?null:`Add`]})},e))})}},g={render:function(e,t){let{PrimaryButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{label:`Default`,children:(0,f.jsx)(n,{children:`Continue`})}),(0,f.jsx)(l,{label:`Loading`,children:(0,f.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Success`,children:(0,f.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Disabled`,children:(0,f.jsx)(n,{disabled:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`As link`,children:(0,f.jsx)(n,{asChild:!0,children:(0,f.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},_=[`Default`,`Sizes`,`States`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { children: 'Save changes' },
  render: (args, context) => {
    const { PrimaryButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <PrimaryButton {...args} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { PrimaryButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['xs', 'sm', 'default', 'lg', 'icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map(
          (size) => (
            <VariantSample key={size} label={size}>
              <PrimaryButton size={size} aria-label={size}>
                <Plus className="size-4" />
                {size.startsWith('icon') ? null : 'Add'}
              </PrimaryButton>
            </VariantSample>
          ),
        )}
      </VariantGallery>
    )
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { PrimaryButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <PrimaryButton>Continue</PrimaryButton>
        </VariantSample>
        <VariantSample label="Loading">
          <PrimaryButton isLoading>Continue</PrimaryButton>
        </VariantSample>
        <VariantSample label="Success">
          <PrimaryButton isSuccess>Continue</PrimaryButton>
        </VariantSample>
        <VariantSample label="Disabled">
          <PrimaryButton disabled>Continue</PrimaryButton>
        </VariantSample>
        <VariantSample label="As link">
          <PrimaryButton asChild>
            <a href="#demo">Continue</a>
          </PrimaryButton>
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...g.parameters?.docs?.source}}}}))();export{m as Default,h as Sizes,g as States,_ as __namedExportsOrder,p as default};