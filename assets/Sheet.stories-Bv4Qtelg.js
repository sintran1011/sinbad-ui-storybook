import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Z as n,a as r,n as i,o as a,t as o}from"./coffee-BMbkrrZY.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Positions:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Dialog/Sheet`,component:n,tags:[`autodocs`]},d={render:function(e,t){let{Sheet:n,SheetTrigger:r,SheetContent:i,SheetHeader:s,SheetTitle:c,SheetDescription:u,Button:d}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(n,{children:[(0,l.jsx)(r,{asChild:!0,children:(0,l.jsx)(d,{children:`Open sheet`})}),(0,l.jsx)(i,{children:(0,l.jsxs)(s,{children:[(0,l.jsx)(c,{children:`Details`}),(0,l.jsx)(u,{children:`View your information.`})]})})]})}},f={render:function(e,t){let{Sheet:n,SheetTrigger:r,SheetContent:i,SheetHeader:s,SheetTitle:c,SheetDescription:u,Button:d}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`right`,`bottom`,`center`].map(e=>(0,l.jsxs)(n,{children:[(0,l.jsx)(r,{asChild:!0,children:(0,l.jsxs)(d,{variant:`outline`,children:[`Open `,e]})}),(0,l.jsx)(i,{side:e,children:(0,l.jsxs)(s,{children:[(0,l.jsxs)(c,{children:[e,` sheet`]}),(0,l.jsx)(u,{children:`Example content shown in this position.`})]})})]},e))})}},p=[`Default`,`Positions`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Positions,p as __namedExportsOrder,u as default,m as n,c as t};