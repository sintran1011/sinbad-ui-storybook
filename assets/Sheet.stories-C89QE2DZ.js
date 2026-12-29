import{n as e}from"./chunk-zsgVPwQN.js";import{Z as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Dialog/Sheet`,component:t,tags:[`autodocs`]},l={render:function(e,t){let{Sheet:n,SheetTrigger:r,SheetContent:o,SheetHeader:c,SheetTitle:l,SheetDescription:u,Button:d}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(n,{children:[(0,s.jsx)(r,{asChild:!0,children:(0,s.jsx)(d,{children:`Open sheet`})}),(0,s.jsx)(o,{children:(0,s.jsxs)(c,{children:[(0,s.jsx)(l,{children:`Details`}),(0,s.jsx)(u,{children:`View your information.`})]})})]})}},u={render:function(e,t){let{Sheet:n,SheetTrigger:r,SheetContent:o,SheetHeader:c,SheetTitle:l,SheetDescription:u,Button:d}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`right`,`bottom`,`center`].map(e=>(0,s.jsxs)(n,{children:[(0,s.jsx)(r,{asChild:!0,children:(0,s.jsxs)(d,{variant:`outline`,children:[`Open `,e]})}),(0,s.jsx)(o,{side:e,children:(0,s.jsxs)(c,{children:[(0,s.jsxs)(l,{children:[e,` sheet`]}),(0,s.jsx)(u,{children:`Example content shown in this position.`})]})})]},e))})}},d=[`Default`,`Positions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, Button } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button>Open sheet</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Details</SheetTitle>
            <SheetDescription>View your information.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    )
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, Button } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-3">
        {(['right', 'bottom', 'center'] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button variant="outline">Open {side}</Button>
            </SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>{side} sheet</SheetTitle>
                <SheetDescription>Example content shown in this position.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Positions,d as __namedExportsOrder,c as default};