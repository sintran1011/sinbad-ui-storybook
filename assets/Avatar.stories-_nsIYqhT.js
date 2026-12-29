import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,n,nn as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";import{n as s,r as c,t as l}from"./VariantGallery-DUoSns7V.js";var u,d,f,p,m;e((()=>{t(),n(),c(),u=o(),d={title:`Avatar/Avatar`,component:r,tags:[`autodocs`]},f={render:function(e,t){let{Avatar:n,AvatarFallback:r,AvatarGroup:o}=t.globals.profile===`coffee`?a:i;return(0,u.jsxs)(o,{children:[(0,u.jsx)(n,{children:(0,u.jsx)(r,{children:`ST`})}),(0,u.jsx)(n,{children:(0,u.jsx)(r,{children:`QH`})})]})}},p={render:function(e,t){let{Avatar:n,AvatarFallback:r}=t.globals.profile===`coffee`?a:i;return(0,u.jsx)(l,{children:[`sm`,`default`,`lg`].map(e=>(0,u.jsx)(s,{label:e,children:(0,u.jsx)(n,{size:e,children:(0,u.jsx)(r,{children:`ST`})})},e))})}},m=[`Default`,`Sizes`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { Avatar, AvatarFallback, AvatarGroup } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>ST</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>QH</AvatarFallback>
        </Avatar>
      </AvatarGroup>
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Avatar, AvatarFallback } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['sm', 'default', 'lg'] as const).map((size) => (
          <VariantSample key={size} label={size}>
            <Avatar size={size}>
              <AvatarFallback>ST</AvatarFallback>
            </Avatar>
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...p.parameters?.docs?.source}}}}))();export{f as Default,p as Sizes,m as __namedExportsOrder,d as default};