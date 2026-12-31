import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,n as r,nt as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Positions:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{n(),r(),l=s(),u={title:`Overlay/Popover`,component:i,tags:[`autodocs`]},d={render:function(e,t){let{Popover:n,PopoverTrigger:r,PopoverContent:i,PopoverHeader:s,PopoverTitle:c,PopoverDescription:u,Button:d}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(n,{children:[(0,l.jsx)(r,{asChild:!0,children:(0,l.jsx)(d,{variant:`outline`,children:`Options`})}),(0,l.jsx)(i,{children:(0,l.jsxs)(s,{children:[(0,l.jsx)(c,{children:`Settings`}),(0,l.jsx)(u,{children:`Choose your preferences.`})]})})]})}},f={render:function(e,t){let{Popover:n,PopoverTrigger:r,PopoverContent:i,Button:s}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-6 p-8`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,l.jsxs)(n,{children:[(0,l.jsx)(r,{asChild:!0,children:(0,l.jsx)(s,{variant:`outline`,children:e})}),(0,l.jsxs)(i,{side:e,className:`w-40`,children:[`Popover on `,e]})]},e))})}},p=[`Default`,`Positions`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Positions,p as __namedExportsOrder,u as default,m as n,c as t};