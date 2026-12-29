import{n as e}from"./chunk-zsgVPwQN.js";import{Gt as t,Ut as n,Xt as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_,v,y,b,x,S;e((()=>{i(),a(),t(),u(),f=c(),p={title:`Button/Button`,component:n,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`outline`,`ghost`,`destructive`,`link`]},size:{control:`select`,options:[`default`,`xs`,`sm`,`lg`,`icon`,`icon-xs`,`icon-sm`,`icon-lg`]}}},m={args:{children:`Continue`,variant:`default`,size:`default`},render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(n,{...e})}},h={...m,args:{...m.args,isLoading:!0}},g={...m,args:{...m.args,isSuccess:!0}},_={...m,args:{...m.args,disabled:!0}},v={...m,args:{...m.args,variant:`outline`}},y={render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`default`,`secondary`,`outline`,`ghost`,`destructive`,`link`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsx)(n,{variant:e,children:`Button`})},e))})}},b={render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsx)(d,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,f.jsx)(l,{label:e,children:(0,f.jsxs)(n,{size:e,"aria-label":e,children:[(0,f.jsx)(r,{}),e.startsWith(`icon`)?null:`Add`]})},e))})}},x={render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?s:o;return(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{label:`Default`,children:(0,f.jsx)(n,{children:`Continue`})}),(0,f.jsx)(l,{label:`Loading`,children:(0,f.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Success`,children:(0,f.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`Disabled`,children:(0,f.jsx)(n,{disabled:!0,children:`Continue`})}),(0,f.jsx)(l,{label:`As link`,children:(0,f.jsx)(n,{asChild:!0,children:(0,f.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},S=[`Default`,`Loading`,`Success`,`Disabled`,`Outline`,`Variants`,`Sizes`,`States`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { children: 'Continue', variant: 'default', size: 'default' },
  render: function Demo(args, context) {
    const { Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Button {...args} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isLoading: true } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSuccess: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, variant: 'outline' } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const).map(
          (variant) => (
            <VariantSample key={variant} label={variant}>
              <Button variant={variant}>Button</Button>
            </VariantSample>
          ),
        )}
      </VariantGallery>
    )
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['xs', 'sm', 'default', 'lg', 'icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map(
          (size) => (
            <VariantSample key={size} label={size}>
              <Button size={size} aria-label={size}>
                <Plus />
                {size.startsWith('icon') ? null : 'Add'}
              </Button>
            </VariantSample>
          ),
        )}
      </VariantGallery>
    )
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <Button>Continue</Button>
        </VariantSample>
        <VariantSample label="Loading">
          <Button isLoading>Continue</Button>
        </VariantSample>
        <VariantSample label="Success">
          <Button isSuccess>Continue</Button>
        </VariantSample>
        <VariantSample label="Disabled">
          <Button disabled>Continue</Button>
        </VariantSample>
        <VariantSample label="As link">
          <Button asChild>
            <a href="#demo">Continue</a>
          </Button>
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...x.parameters?.docs?.source}}}}))();export{m as Default,_ as Disabled,h as Loading,v as Outline,b as Sizes,x as States,g as Success,y as Variants,S as __namedExportsOrder,p as default};