import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Dt as n,Gt as r,Xt as i,a,n as o,o as s,t as c}from"./coffee-OzGVkF_d.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=t({Default:()=>g,Sizes:()=>_,States:()=>v,__namedExportsOrder:()=>y,default:()=>h}),m,h,g,_,v,y,b=e((()=>{a(),o(),r(),d(),m=l(),h={title:`Button/PrimaryButton`,component:n},g={args:{children:`Save changes`},render:(e,t)=>{let{PrimaryButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(n,{...e})}},_={render:function(e,t){let{PrimaryButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsxs)(n,{size:e,"aria-label":e,children:[(0,m.jsx)(i,{className:`size-4`}),e.startsWith(`icon`)?null:`Add`]})},e))})}},v={render:function(e,t){let{PrimaryButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{label:`Default`,children:(0,m.jsx)(n,{children:`Continue`})}),(0,m.jsx)(u,{label:`Loading`,children:(0,m.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Success`,children:(0,m.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Disabled`,children:(0,m.jsx)(n,{disabled:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`As link`,children:(0,m.jsx)(n,{asChild:!0,children:(0,m.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},y=[`Default`,`Sizes`,`States`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { children: 'Save changes' },
  render: (args, context) => {
    const { PrimaryButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <PrimaryButton {...args} />
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}}}));b();export{g as Default,_ as Sizes,v as States,y as __namedExportsOrder,h as default,b as n,p as t};