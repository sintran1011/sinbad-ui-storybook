import{n as e}from"./chunk-zsgVPwQN.js";import{R as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Input/Textarea`,component:t,tags:[`autodocs`]},l={args:{placeholder:`Write a note`,className:`max-w-sm`},render:function(e,t){let{Textarea:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={render:function(e,t){let{Textarea:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(`div`,{className:`grid max-w-3xl gap-5 sm:grid-cols-2`,children:[(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Empty`,(0,s.jsx)(n,{placeholder:`Write a note`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Filled`,(0,s.jsx)(n,{defaultValue:`Monthly review completed.`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Invalid`,(0,s.jsx)(n,{"aria-invalid":!0,defaultValue:`Invalid note`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Disabled`,(0,s.jsx)(n,{disabled:!0,defaultValue:`Disabled`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Read only`,(0,s.jsx)(n,{readOnly:!0,defaultValue:`Read only`})]})]})}},d=[`Default`,`States`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { placeholder: 'Write a note', className: 'max-w-sm' },
  render: function Demo(args, context) {
    const { Textarea } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Textarea {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Textarea } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="grid max-w-3xl gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          Empty
          <Textarea placeholder="Write a note" />
        </label>
        <label className="space-y-2 text-sm">
          Filled
          <Textarea defaultValue="Monthly review completed." />
        </label>
        <label className="space-y-2 text-sm">
          Invalid
          <Textarea aria-invalid defaultValue="Invalid note" />
        </label>
        <label className="space-y-2 text-sm">
          Disabled
          <Textarea disabled defaultValue="Disabled" />
        </label>
        <label className="space-y-2 text-sm">
          Read only
          <Textarea readOnly defaultValue="Read only" />
        </label>
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as States,d as __namedExportsOrder,c as default};