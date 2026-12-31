import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Gt as n,Ut as r,Xt as i,a,n as o,o as s,t as c}from"./coffee-OzGVkF_d.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=t({Default:()=>g,Disabled:()=>y,Loading:()=>_,Outline:()=>b,Sizes:()=>S,States:()=>C,Success:()=>v,Variants:()=>x,__namedExportsOrder:()=>w,default:()=>h}),m,h,g,_,v,y,b,x,S,C,w,T=e((()=>{a(),o(),n(),d(),m=l(),h={title:`Button/Button`,component:r,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`outline`,`ghost`,`destructive`,`link`]},size:{control:`select`,options:[`default`,`xs`,`sm`,`lg`,`icon`,`icon-xs`,`icon-sm`,`icon-lg`]}}},g={args:{children:`Continue`,variant:`default`,size:`default`},render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(n,{...e})}},_={...g,args:{...g.args,isLoading:!0}},v={...g,args:{...g.args,isSuccess:!0}},y={...g,args:{...g.args,disabled:!0}},b={...g,args:{...g.args,variant:`outline`}},x={render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`default`,`secondary`,`outline`,`ghost`,`destructive`,`link`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsx)(n,{variant:e,children:`Button`})},e))})}},S={render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsxs)(n,{size:e,"aria-label":e,children:[(0,m.jsx)(i,{}),e.startsWith(`icon`)?null:`Add`]})},e))})}},C={render:function(e,t){let{Button:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{label:`Default`,children:(0,m.jsx)(n,{children:`Continue`})}),(0,m.jsx)(u,{label:`Loading`,children:(0,m.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Success`,children:(0,m.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Disabled`,children:(0,m.jsx)(n,{disabled:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`As link`,children:(0,m.jsx)(n,{asChild:!0,children:(0,m.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},w=[`Default`,`Loading`,`Success`,`Disabled`,`Outline`,`Variants`,`Sizes`,`States`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { children: 'Continue', variant: 'default', size: 'default' },
  render: function Demo(args, context) {
    const { Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Button {...args} />
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isLoading: true } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSuccess: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, variant: 'outline' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}}));T();export{g as Default,y as Disabled,_ as Loading,b as Outline,S as Sizes,C as States,v as Success,x as Variants,w as __namedExportsOrder,h as default,T as n,p as t};