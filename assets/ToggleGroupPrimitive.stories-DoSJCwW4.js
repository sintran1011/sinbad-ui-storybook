import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,n as r,o as i,t as a,u as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Multiple:()=>f,Variants:()=>p,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{n(),r(),l=s(),u={title:`Toggle/ToggleGroupPrimitive`,component:o,tags:[`autodocs`],args:{type:`single`}},d={render:function(e,t){let{ToggleGroupPrimitive:n,ToggleGroupItem:r}=t.globals.profile===`coffee`?a:i;return(0,l.jsxs)(n,{type:`single`,defaultValue:`day`,children:[(0,l.jsx)(r,{value:`day`,children:`Day`}),(0,l.jsx)(r,{value:`week`,children:`Week`})]})}},f={render:function(e,t){let{ToggleGroupPrimitive:n,ToggleGroupItem:r}=t.globals.profile===`coffee`?a:i;return(0,l.jsxs)(n,{type:`multiple`,variant:`outline`,defaultValue:[`bold`,`italic`],children:[(0,l.jsx)(r,{value:`bold`,children:`Bold`}),(0,l.jsx)(r,{value:`italic`,children:`Italic`}),(0,l.jsx)(r,{value:`underline`,children:`Underline`})]})}},p={render:function(e,t){let{ToggleGroupPrimitive:n,ToggleGroupItem:r}=t.globals.profile===`coffee`?a:i;return(0,l.jsxs)(`div`,{className:`space-y-4`,children:[[`default`,`outline`].map(e=>(0,l.jsxs)(n,{type:`single`,variant:e,defaultValue:`day`,children:[(0,l.jsx)(r,{value:`day`,children:`Day`}),(0,l.jsx)(r,{value:`week`,children:`Week`}),(0,l.jsx)(r,{value:`month`,disabled:!0,children:`Month`})]},e)),(0,l.jsxs)(n,{type:`single`,orientation:`vertical`,defaultValue:`day`,variant:`outline`,children:[(0,l.jsx)(r,{value:`day`,children:`Day`}),(0,l.jsx)(r,{value:`week`,children:`Week`})]})]})}},m=[`Default`,`Multiple`,`Variants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { ToggleGroupPrimitive, ToggleGroupItem } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <ToggleGroupPrimitive type="single" defaultValue="day">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroupPrimitive>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { ToggleGroupPrimitive, ToggleGroupItem } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <ToggleGroupPrimitive type="multiple" variant="outline" defaultValue={['bold', 'italic']}>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroupPrimitive>
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { ToggleGroupPrimitive, ToggleGroupItem } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="space-y-4">
        {(['default', 'outline'] as const).map((variant) => (
          <ToggleGroupPrimitive key={variant} type="single" variant={variant} defaultValue="day">
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
            <ToggleGroupItem value="month" disabled>
              Month
            </ToggleGroupItem>
          </ToggleGroupPrimitive>
        ))}
        <ToggleGroupPrimitive
          type="single"
          orientation="vertical"
          defaultValue="day"
          variant="outline"
        >
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
        </ToggleGroupPrimitive>
      </div>
    )
  },
}`,...p.parameters?.docs?.source}}}}));h();export{d as Default,f as Multiple,p as Variants,m as __namedExportsOrder,u as default,h as n,c as t};