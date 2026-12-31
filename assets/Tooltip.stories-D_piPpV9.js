import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{O as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Positions:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Overlay/Tooltip`,component:n,tags:[`autodocs`]},d={render:function(e,t){let{Tooltip:n,TooltipTrigger:r,TooltipContent:i,Button:s}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(n,{children:[(0,l.jsx)(r,{asChild:!0,children:(0,l.jsx)(s,{variant:`outline`,children:`Hover or focus`})}),(0,l.jsx)(i,{children:`Helpful information`})]})}},f={render:function(e,t){let{Tooltip:n,TooltipTrigger:r,TooltipContent:i,Button:s}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-6 p-12`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,l.jsxs)(n,{children:[(0,l.jsx)(r,{asChild:!0,children:(0,l.jsx)(s,{variant:`outline`,children:e})}),(0,l.jsxs)(i,{side:e,children:[e,` tooltip`]})]},e))})}},p=[`Default`,`Positions`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { Tooltip, TooltipTrigger, TooltipContent, Button } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover or focus</Button>
        </TooltipTrigger>
        <TooltipContent>Helpful information</TooltipContent>
      </Tooltip>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Tooltip, TooltipTrigger, TooltipContent, Button } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-6 p-12">
        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>{side} tooltip</TooltipContent>
          </Tooltip>
        ))}
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Positions,p as __namedExportsOrder,u as default,m as n,c as t};