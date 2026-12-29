import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,n,o as r,t as i,z as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{t(),n(),s=o(),c={title:`Input/Input`,component:a,tags:[`autodocs`]},l={args:{placeholder:`Enter your name`,className:`max-w-xs`},render:function(e,t){let{Input:n}=t.globals.profile===`coffee`?i:r;return(0,s.jsx)(n,{...e})}},u={...l,args:{...l.args,disabled:!0}},d={render:function(e,t){let{Input:n}=t.globals.profile===`coffee`?i:r;return(0,s.jsxs)(`div`,{className:`grid max-w-3xl gap-5 sm:grid-cols-2`,children:[(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Text`,(0,s.jsx)(n,{placeholder:`Full name`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Email`,(0,s.jsx)(n,{type:`email`,placeholder:`name@example.com`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Password`,(0,s.jsx)(n,{type:`password`,defaultValue:`demo1234`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Number`,(0,s.jsx)(n,{type:`number`,placeholder:`100`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Search`,(0,s.jsx)(n,{type:`search`,placeholder:`Search records`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`File`,(0,s.jsx)(n,{type:`file`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Invalid`,(0,s.jsx)(n,{"aria-invalid":!0,defaultValue:`Invalid value`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Disabled`,(0,s.jsx)(n,{disabled:!0,defaultValue:`Disabled`})]}),(0,s.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Read only`,(0,s.jsx)(n,{readOnly:!0,defaultValue:`Read only`})]})]})}},f=[`Default`,`Disabled`,`TypesAndStates`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { placeholder: 'Enter your name', className: 'max-w-xs' },
  render: function Demo(args, context) {
    const { Input } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Input {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Input } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="grid max-w-3xl gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          Text
          <Input placeholder="Full name" />
        </label>
        <label className="space-y-2 text-sm">
          Email
          <Input type="email" placeholder="name@example.com" />
        </label>
        <label className="space-y-2 text-sm">
          Password
          <Input type="password" defaultValue="demo1234" />
        </label>
        <label className="space-y-2 text-sm">
          Number
          <Input type="number" placeholder="100" />
        </label>
        <label className="space-y-2 text-sm">
          Search
          <Input type="search" placeholder="Search records" />
        </label>
        <label className="space-y-2 text-sm">
          File
          <Input type="file" />
        </label>
        <label className="space-y-2 text-sm">
          Invalid
          <Input aria-invalid defaultValue="Invalid value" />
        </label>
        <label className="space-y-2 text-sm">
          Disabled
          <Input disabled defaultValue="Disabled" />
        </label>
        <label className="space-y-2 text-sm">
          Read only
          <Input readOnly defaultValue="Read only" />
        </label>
      </div>
    )
  },
}`,...d.parameters?.docs?.source}}}}))();export{l as Default,u as Disabled,d as TypesAndStates,f as __namedExportsOrder,c as default};