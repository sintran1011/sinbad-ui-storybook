import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{R as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,States:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Input/Textarea`,component:n,tags:[`autodocs`]},d={args:{placeholder:`Write a note`,className:`max-w-sm`},render:function(e,t){let{Textarea:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={render:function(e,t){let{Textarea:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(`div`,{className:`grid max-w-3xl gap-5 sm:grid-cols-2`,children:[(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Empty`,(0,l.jsx)(n,{placeholder:`Write a note`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Filled`,(0,l.jsx)(n,{defaultValue:`Monthly review completed.`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Invalid`,(0,l.jsx)(n,{"aria-invalid":!0,defaultValue:`Invalid note`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Disabled`,(0,l.jsx)(n,{disabled:!0,defaultValue:`Disabled`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Read only`,(0,l.jsx)(n,{readOnly:!0,defaultValue:`Read only`})]})]})}},p=[`Default`,`States`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { placeholder: 'Write a note', className: 'max-w-sm' },
  render: function Demo(args, context) {
    const { Textarea } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Textarea {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as States,p as __namedExportsOrder,u as default,m as n,c as t};