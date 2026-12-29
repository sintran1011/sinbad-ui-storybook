import{n as e}from"./chunk-zsgVPwQN.js";import{Gt as t,Nt as n,Xt as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_,v,y,b,x,S;e((()=>{i(),a(),t(),u(),f=c(),p=[`blue`,`red`,`orange`,`pink`,`green`,`yellow`,`purple`,`cyan`],m={title:`Button/StarBorderButton`,component:n,tags:[`autodocs`],argTypes:{color:{control:`select`,options:p}}},h={args:{children:`Open`,color:`green`},render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(n,{...e})}},g={render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:p.map(e=>(0,f.jsx)(n,{color:e,children:e},e))})}},_={...h,args:{...h.args,isLoading:!0}},v={...h,args:{...h.args,isSuccess:!0}},y={render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsxs)(n,{size:e,"aria-label":e,children:[(0,f.jsx)(r,{className:`size-4`}),e.startsWith(`icon`)?null:`Add`]})},e))})}},b={render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{label:`Default`,children:(0,f.jsx)(n,{children:`Continue`})}),(0,f.jsx)(l,{label:`Loading`,children:(0,f.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Success`,children:(0,f.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Disabled`,children:(0,f.jsx)(n,{disabled:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`As link`,children:(0,f.jsx)(n,{asChild:!0,children:(0,f.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},x={...h,args:{...h.args,star:!1}},S=[`Default`,`Colors`,`Loading`,`Success`,`Sizes`,`States`,`WithoutStar`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { children: 'Open', color: 'green' },
  render: function Demo(args, context) {
    const { StarBorderButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <StarBorderButton {...args} />
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { StarBorderButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <StarBorderButton key={color} color={color}>
            {color}
          </StarBorderButton>
        ))}
      </div>
    )
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isLoading: true } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSuccess: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { StarBorderButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['xs', 'sm', 'default', 'lg', 'icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map(
          (size) => (
            <VariantSample key={size} label={size}>
              <StarBorderButton size={size} aria-label={size}>
                <Plus className="size-4" />
                {size.startsWith('icon') ? null : 'Add'}
              </StarBorderButton>
            </VariantSample>
          ),
        )}
      </VariantGallery>
    )
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { StarBorderButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <StarBorderButton>Continue</StarBorderButton>
        </VariantSample>
        <VariantSample label="Loading">
          <StarBorderButton isLoading>Continue</StarBorderButton>
        </VariantSample>
        <VariantSample label="Success">
          <StarBorderButton isSuccess>Continue</StarBorderButton>
        </VariantSample>
        <VariantSample label="Disabled">
          <StarBorderButton disabled>Continue</StarBorderButton>
        </VariantSample>
        <VariantSample label="As link">
          <StarBorderButton asChild>
            <a href="#demo">Continue</a>
          </StarBorderButton>
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, star: false } }`,...x.parameters?.docs?.source}}}}))();export{g as Colors,h as Default,_ as Loading,y as Sizes,b as States,v as Success,x as WithoutStar,S as __namedExportsOrder,m as default};