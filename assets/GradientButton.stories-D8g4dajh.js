import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{At as n,Gt as r,Xt as i,a,n as o,o as s,t as c}from"./coffee-OzGVkF_d.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=t({Colors:()=>y,Default:()=>g,Loading:()=>_,Sizes:()=>b,States:()=>x,Success:()=>v,__namedExportsOrder:()=>S,default:()=>h}),m,h,g,_,v,y,b,x,S,C=e((()=>{a(),o(),r(),d(),m=l(),h={title:`Button/GradientButton`,component:n,tags:[`autodocs`],argTypes:{color:{control:`select`,options:[`blue`,`red`,`orange`,`pink`,`green`,`yellow`]}}},g={args:{children:`Continue`,color:`blue`,star:!0},render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(n,{...e})}},_={...g,args:{...g.args,isLoading:!0}},v={...g,args:{...g.args,isSuccess:!0}},y={render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(`div`,{className:`space-y-5`,children:[!1,!0].map(e=>(0,m.jsxs)(`div`,{className:`space-y-2`,children:[(0,m.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground`,children:e?`With star border`:`Gradient`}),(0,m.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`blue`,`red`,`orange`,`pink`,`green`,`yellow`].map(t=>(0,m.jsx)(n,{color:t,star:e,children:t},t))})]},String(e)))})}},b={render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsxs)(n,{size:e,"aria-label":e,children:[(0,m.jsx)(i,{className:`size-4`}),e.startsWith(`icon`)?null:`Add`]})},e))})}},x={render:function(e,t){let{GradientButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{label:`Default`,children:(0,m.jsx)(n,{children:`Continue`})}),(0,m.jsx)(u,{label:`Loading`,children:(0,m.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Success`,children:(0,m.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Disabled`,children:(0,m.jsx)(n,{disabled:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`As link`,children:(0,m.jsx)(n,{asChild:!0,children:(0,m.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},S=[`Default`,`Loading`,`Success`,`Colors`,`Sizes`,`States`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { children: 'Continue', color: 'blue', star: true },
  render: function Demo(args, context) {
    const { GradientButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <GradientButton {...args} />
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isLoading: true } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSuccess: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}}}));C();export{y as Colors,g as Default,_ as Loading,b as Sizes,x as States,v as Success,S as __namedExportsOrder,h as default,C as n,p as t};