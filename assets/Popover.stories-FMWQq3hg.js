import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,n,nt as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{t(),n(),s=o(),c={title:`Overlay/Popover`,component:r,tags:[`autodocs`]},l={render:function(e,t){let{Popover:n,PopoverTrigger:r,PopoverContent:o,PopoverHeader:c,PopoverTitle:l,PopoverDescription:u,Button:d}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(n,{children:[(0,s.jsx)(r,{asChild:!0,children:(0,s.jsx)(d,{variant:`outline`,children:`Options`})}),(0,s.jsx)(o,{children:(0,s.jsxs)(c,{children:[(0,s.jsx)(l,{children:`Settings`}),(0,s.jsx)(u,{children:`Choose your preferences.`})]})})]})}},u={render:function(e,t){let{Popover:n,PopoverTrigger:r,PopoverContent:o,Button:c}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-6 p-8`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,s.jsxs)(n,{children:[(0,s.jsx)(r,{asChild:!0,children:(0,s.jsx)(c,{variant:`outline`,children:e})}),(0,s.jsxs)(o,{side:e,className:`w-40`,children:[`Popover on `,e]})]},e))})}},d=[`Default`,`Positions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const {
      Popover,
      PopoverTrigger,
      PopoverContent,
      PopoverHeader,
      PopoverTitle,
      PopoverDescription,
      Button,
    } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Options</Button>
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Settings</PopoverTitle>
            <PopoverDescription>Choose your preferences.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    )
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Popover, PopoverTrigger, PopoverContent, Button } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-6 p-8">
        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <Popover key={side}>
            <PopoverTrigger asChild>
              <Button variant="outline">{side}</Button>
            </PopoverTrigger>
            <PopoverContent side={side} className="w-40">
              Popover on {side}
            </PopoverContent>
          </Popover>
        ))}
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Positions,d as __namedExportsOrder,c as default};