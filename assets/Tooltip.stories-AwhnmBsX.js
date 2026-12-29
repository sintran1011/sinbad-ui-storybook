import{n as e}from"./chunk-zsgVPwQN.js";import{O as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Overlay/Tooltip`,component:t,tags:[`autodocs`]},l={render:function(e,t){let{Tooltip:n,TooltipTrigger:r,TooltipContent:o,Button:c}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(n,{children:[(0,s.jsx)(r,{asChild:!0,children:(0,s.jsx)(c,{variant:`outline`,children:`Hover or focus`})}),(0,s.jsx)(o,{children:`Helpful information`})]})}},u={render:function(e,t){let{Tooltip:n,TooltipTrigger:r,TooltipContent:o,Button:c}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-6 p-12`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,s.jsxs)(n,{children:[(0,s.jsx)(r,{asChild:!0,children:(0,s.jsx)(c,{variant:`outline`,children:e})}),(0,s.jsxs)(o,{side:e,children:[e,` tooltip`]})]},e))})}},d=[`Default`,`Positions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Positions,d as __namedExportsOrder,c as default};