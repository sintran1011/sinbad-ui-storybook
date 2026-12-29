import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,n,o as r,t as i,u as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{t(),n(),s=o(),c={title:`Toggle/ToggleGroupPrimitive`,component:a,tags:[`autodocs`],args:{type:`single`}},l={render:function(e,t){let{ToggleGroupPrimitive:n,ToggleGroupItem:a}=t.globals.profile===`coffee`?i:r;return(0,s.jsxs)(n,{type:`single`,defaultValue:`day`,children:[(0,s.jsx)(a,{value:`day`,children:`Day`}),(0,s.jsx)(a,{value:`week`,children:`Week`})]})}},u={render:function(e,t){let{ToggleGroupPrimitive:n,ToggleGroupItem:a}=t.globals.profile===`coffee`?i:r;return(0,s.jsxs)(n,{type:`multiple`,variant:`outline`,defaultValue:[`bold`,`italic`],children:[(0,s.jsx)(a,{value:`bold`,children:`Bold`}),(0,s.jsx)(a,{value:`italic`,children:`Italic`}),(0,s.jsx)(a,{value:`underline`,children:`Underline`})]})}},d={render:function(e,t){let{ToggleGroupPrimitive:n,ToggleGroupItem:a}=t.globals.profile===`coffee`?i:r;return(0,s.jsxs)(`div`,{className:`space-y-4`,children:[[`default`,`outline`].map(e=>(0,s.jsxs)(n,{type:`single`,variant:e,defaultValue:`day`,children:[(0,s.jsx)(a,{value:`day`,children:`Day`}),(0,s.jsx)(a,{value:`week`,children:`Week`}),(0,s.jsx)(a,{value:`month`,disabled:!0,children:`Month`})]},e)),(0,s.jsxs)(n,{type:`single`,orientation:`vertical`,defaultValue:`day`,variant:`outline`,children:[(0,s.jsx)(a,{value:`day`,children:`Day`}),(0,s.jsx)(a,{value:`week`,children:`Week`})]})]})}},f=[`Default`,`Multiple`,`Variants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}}))();export{l as Default,u as Multiple,d as Variants,f as __namedExportsOrder,c as default};