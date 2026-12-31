import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,n as r,o as i,t as a,z as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Disabled:()=>f,TypesAndStates:()=>p,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{n(),r(),l=s(),u={title:`Input/Input`,component:o,tags:[`autodocs`]},d={args:{placeholder:`Enter your name`,className:`max-w-xs`},render:function(e,t){let{Input:n}=t.globals.profile===`coffee`?a:i;return(0,l.jsx)(n,{...e})}},f={...d,args:{...d.args,disabled:!0}},p={render:function(e,t){let{Input:n}=t.globals.profile===`coffee`?a:i;return(0,l.jsxs)(`div`,{className:`grid max-w-3xl gap-5 sm:grid-cols-2`,children:[(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Text`,(0,l.jsx)(n,{placeholder:`Full name`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Email`,(0,l.jsx)(n,{type:`email`,placeholder:`name@example.com`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Password`,(0,l.jsx)(n,{type:`password`,defaultValue:`demo1234`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Number`,(0,l.jsx)(n,{type:`number`,placeholder:`100`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Search`,(0,l.jsx)(n,{type:`search`,placeholder:`Search records`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`File`,(0,l.jsx)(n,{type:`file`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Invalid`,(0,l.jsx)(n,{"aria-invalid":!0,defaultValue:`Invalid value`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Disabled`,(0,l.jsx)(n,{disabled:!0,defaultValue:`Disabled`})]}),(0,l.jsxs)(`label`,{className:`space-y-2 text-sm`,children:[`Read only`,(0,l.jsx)(n,{readOnly:!0,defaultValue:`Read only`})]})]})}},m=[`Default`,`Disabled`,`TypesAndStates`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { placeholder: 'Enter your name', className: 'max-w-xs' },
  render: function Demo(args, context) {
    const { Input } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Input {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}}}));h();export{d as Default,f as Disabled,p as TypesAndStates,m as __namedExportsOrder,u as default,h as n,c as t};