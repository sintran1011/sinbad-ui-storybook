import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{$t as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";import{n as c,r as l,t as u}from"./VariantGallery-BMFqaVCw.js";var d,f=e((()=>{d=``+new URL(`avatar-demo-DutDVfy_.jpg`,import.meta.url).href})),p=t({Default:()=>g,Sizes:()=>_,__namedExportsOrder:()=>v,default:()=>h}),m,h,g,_,v,y=e((()=>{r(),i(),l(),f(),m=s(),h={title:`Avatar/Avatar`,component:n,tags:[`autodocs`]},g={render:function(e,t){let{Avatar:n,AvatarImage:r,AvatarFallback:i,AvatarGroup:s}=t.globals.profile===`coffee`?o:a;return(0,m.jsxs)(u,{children:[(0,m.jsx)(c,{label:`With image`,children:(0,m.jsxs)(n,{size:`lg`,children:[(0,m.jsx)(r,{src:d,alt:`Demo user portrait`}),(0,m.jsx)(i,{children:`AL`})]})}),(0,m.jsx)(c,{label:`Fallback`,children:(0,m.jsx)(n,{size:`lg`,children:(0,m.jsx)(i,{children:`ST`})})}),(0,m.jsx)(c,{label:`Group`,children:(0,m.jsxs)(s,{children:[(0,m.jsxs)(n,{size:`lg`,children:[(0,m.jsx)(r,{src:d,alt:`Demo user portrait`}),(0,m.jsx)(i,{children:`AL`})]}),(0,m.jsx)(n,{size:`lg`,children:(0,m.jsx)(i,{children:`ST`})}),(0,m.jsx)(n,{size:`lg`,children:(0,m.jsx)(i,{children:`QH`})})]})})]})}},_={render:function(e,t){let{Avatar:n,AvatarImage:r,AvatarFallback:i}=t.globals.profile===`coffee`?o:a;return(0,m.jsx)(u,{children:[`sm`,`default`,`lg`].map(e=>(0,m.jsxs)(c,{label:e,children:[(0,m.jsxs)(n,{size:e,children:[(0,m.jsx)(r,{src:d,alt:`Demo user portrait`}),(0,m.jsx)(i,{children:`AL`})]}),(0,m.jsx)(n,{size:e,children:(0,m.jsx)(i,{children:`ST`})})]},e))})}},v=[`Default`,`Sizes`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Avatar, AvatarImage, AvatarFallback, AvatarGroup } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        <VariantSample label="With image">
          <Avatar size="lg">
            <AvatarImage src={avatarPhoto} alt="Demo user portrait" />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        </VariantSample>
        <VariantSample label="Fallback">
          <Avatar size="lg">
            <AvatarFallback>ST</AvatarFallback>
          </Avatar>
        </VariantSample>
        <VariantSample label="Group">
          <AvatarGroup>
            <Avatar size="lg">
              <AvatarImage src={avatarPhoto} alt="Demo user portrait" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>ST</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>QH</AvatarFallback>
            </Avatar>
          </AvatarGroup>
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Avatar, AvatarImage, AvatarFallback } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['sm', 'default', 'lg'] as const).map((size) => (
          <VariantSample key={size} label={size}>
            <Avatar size={size}>
              <AvatarImage src={avatarPhoto} alt="Demo user portrait" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <Avatar size={size}>
              <AvatarFallback>ST</AvatarFallback>
            </Avatar>
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,..._.parameters?.docs?.source}}}}));y();export{g as Default,_ as Sizes,v as __namedExportsOrder,h as default,y as n,p as t};