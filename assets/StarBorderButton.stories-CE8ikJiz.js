import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Gt as n,Nt as r,Yt as i,a,n as o,o as s,t as c}from"./coffee-B5WoxL2u.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=t({Colors:()=>v,Default:()=>_,Loading:()=>y,Sizes:()=>x,States:()=>S,Success:()=>b,WithoutStar:()=>C,__namedExportsOrder:()=>w,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T=e((()=>{a(),o(),n(),d(),m=l(),h=[`blue`,`red`,`orange`,`pink`,`green`,`yellow`,`purple`,`cyan`],g={title:`Button/StarBorderButton`,component:r,tags:[`autodocs`],argTypes:{color:{control:`select`,options:h}}},_={args:{children:`Open`,color:`green`},render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(n,{...e})}},v={render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:h.map(e=>(0,m.jsx)(n,{color:e,children:e},e))})}},y={..._,args:{..._.args,isLoading:!0}},b={..._,args:{..._.args,isSuccess:!0}},x={render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsx)(f,{children:[`xs`,`sm`,`default`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`].map(e=>(0,m.jsx)(u,{label:e,children:(0,m.jsxs)(n,{size:e,"aria-label":e,children:[(0,m.jsx)(i,{className:`size-4`}),e.startsWith(`icon`)?null:`Add`]})},e))})}},S={render:function(e,t){let{StarBorderButton:n}=t.globals.profile===`coffee`?c:s;return(0,m.jsxs)(f,{children:[(0,m.jsx)(u,{label:`Default`,children:(0,m.jsx)(n,{children:`Continue`})}),(0,m.jsx)(u,{label:`Loading`,children:(0,m.jsx)(n,{isLoading:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Success`,children:(0,m.jsx)(n,{isSuccess:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`Disabled`,children:(0,m.jsx)(n,{disabled:!0,children:`Continue`})}),(0,m.jsx)(u,{label:`As link`,children:(0,m.jsx)(n,{asChild:!0,children:(0,m.jsx)(`a`,{href:`#demo`,children:`Continue`})})})]})}},C={..._,args:{..._.args,star:!1}},w=[`Default`,`Colors`,`Loading`,`Success`,`Sizes`,`States`,`WithoutStar`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { children: 'Open', color: 'green' },
  render: function Demo(args, context) {
    const { StarBorderButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <StarBorderButton {...args} />
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isLoading: true } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSuccess: true } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, star: false } }`,...C.parameters?.docs?.source}}}}));T();export{v as Colors,_ as Default,y as Loading,x as Sizes,S as States,b as Success,C as WithoutStar,w as __namedExportsOrder,g as default,T as n,p as t};